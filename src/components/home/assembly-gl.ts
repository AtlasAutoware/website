/*
 * Draws the car coming apart and going back together, with real depth.
 *
 * Every picture was rendered from one fixed camera with no perspective, so a part that is lifted
 * straight up is the same picture moved up the screen. Depth maps say what is in front of what, so a
 * part on its way down slides behind the things it should. Each part has two pictures, lit in the
 * air and lit in its place, and each step has a map of the shadow the part throws on the car. Both
 * fade in over the last few centimeters, so nothing changes at the moment a part lands.
 *
 * The state is one number, q: how many parts are on the car. 0 is the bare truck, 10 the whole car.
 */
import data from "@/assets/car/asm.json";

type Rect = [number, number, number, number];
type PartData = {
  name: string;
  /** Where the part sits, and the area its depth map covers, as shares of the stage. */
  rect: Rect;
  z: Rect;
  shade: Rect | null;
  /** How far up it hangs: on screen, and toward the camera in depth-map units. */
  lift: number;
  liftz: number;
  lift_mm: number;
  /** How far aside it hangs. */
  dx: number;
  dy: number;
  dz: number;
};

const PARTS = data.parts as unknown as PartData[];
const BASE = data.base as unknown as Rect;
export const PART_COUNT = PARTS.length;
export const STAGE_ASPECT = data.aspect;

const files = import.meta.glob("/src/assets/car/asm/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
}) as Record<string, string>;
export const layerUrl = (name: string, size: "l" | "s") =>
  files[`/src/assets/car/asm/${name}-${size}.webp`] ?? "";

const VERT = `#version 300 es
in vec2 p; uniform vec4 rect; uniform vec2 move; out vec2 uv; out vec2 at;
void main(){ uv = p; at = rect.xy + p * rect.zw + move; gl_Position = vec4(at.x * 2. - 1., 1. - at.y * 2., 0., 1.); }`;

const CAR = `#version 300 es
precision highp float; in vec2 uv; in vec2 at; out vec4 o;
uniform sampler2D tex, shade; uniform vec4 srect; uniform float dark, alpha;
void main(){
  vec4 c = texture(tex, uv); vec2 s = (at - srect.xy) / srect.zw;
  if (dark > 0. && all(greaterThan(s, vec2(0.))) && all(lessThan(s, vec2(1.)))) c.rgb *= mix(vec3(1.), texture(shade, s).rgb / .8, dark);
  o = vec4(min(c.rgb, vec3(c.a)), c.a) * alpha;
}`;

const PART = `#version 300 es
precision highp float; in vec2 uv; in vec2 at; out vec4 o;
uniform sampler2D tex, depth; uniform vec4 zrect; uniform vec2 move; uniform float seated, near, solid;
float seen(vec2 d){
  vec2 b = (at + d - zrect.xy) / zrect.zw;
  if (any(lessThan(b, vec2(0.))) || any(greaterThan(b, vec2(1.)))) return 1.;
  vec2 q = clamp((at + d - move - zrect.xy) / zrect.zw, 0., 1.);
  return step(texture(depth, q).g - near, texture(depth, b).r + .0055);
}
void main(){
  vec4 a = texture(tex, vec2(uv.x * .5, uv.y)), b = texture(tex, vec2(.5 + uv.x * .5, uv.y));
  vec4 c = mix(a, b, seated); float v = 1.;
  if (solid < .5) {
    // Nine looks, two thirds of a pixel apart, so the edge of whatever is in front stays smooth.
    vec2 t = .66 / vec2(textureSize(depth, 0)) * zrect.zw; v = 0.;
    for (int i = 0; i < 9; i++) v += seen(t * vec2(i % 3 - 1, i / 3 - 1)) / 9.;
  }
  o = c * v;
}`;

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => v * v * (3 - 2 * v);

/** Where part i (from 0) is when q parts are on: 1 hangs in the air, 0 sits in its place. */
function height(i: number, q: number, rise: number) {
  const { lift_mm } = PARTS[i];
  // High parts set off while the one before is still landing. Low ones wait their turn.
  const early = lift_mm >= 300 ? 0.55 : lift_mm >= 150 ? 0.35 : 0;
  const s = clamp((q - i + early) / (1 + early));
  return { up: rise * (1 - smooth(s)), aside: 1 - smooth(clamp(s / 0.7)) };
}

export type AssemblyPlayer = {
  /** rise: how high the parts hang, 1 for all the way up. Less where the screen is short. */
  draw: (q: number, rise: number) => void;
  resize: () => void;
  destroy: () => void;
};

const load = (src: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () =>
      i.decode
        ? i.decode().then(
            () => done(i),
            () => done(i),
          )
        : done(i);
    i.onerror = () => fail(new Error(src));
    i.src = src;
  });

/** Resolves once every picture is on the graphics card, or to null where that can't be done. */
export async function createPlayer(
  canvas: HTMLCanvasElement,
  size: "l" | "s",
  stopped: () => boolean,
): Promise<AssemblyPlayer | null> {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;

  const program = (frag: string) => {
    const pr = gl.createProgram();
    if (!pr) return null;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, frag],
    ] as const) {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(pr, sh);
    }
    gl.bindAttribLocation(pr, 0, "p");
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    const cache = new Map<string, WebGLUniformLocation | null>();
    const u = (n: string) => {
      if (!cache.has(n)) cache.set(n, gl.getUniformLocation(pr, n));
      return cache.get(n) ?? null;
    };
    return { pr, u };
  };
  const car = program(CAR);
  const part = program(PART);
  if (!car || !part) return null;

  const names = [
    ...Array.from({ length: PART_COUNT + 1 }, (_, i) => `b${i}`),
    ...PARTS.flatMap((p, i) => [`p${i + 1}`, `z${i + 1}`, ...(p.shade ? [`r${i + 1}`] : [])]),
  ];
  const tex = new Map<string, WebGLTexture>();
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  let pictures: HTMLImageElement[];
  try {
    pictures = await Promise.all(names.map((n) => load(layerUrl(n, size))));
  } catch {
    return null;
  }
  // Hand them over a few at a time, so a page that is being scrolled doesn't stall.
  for (let k = 0; k < names.length; k++) {
    if (stopped() || gl.isContextLost()) return null;
    const t = gl.createTexture();
    if (!t) return null;
    const map = names[k][0] === "z";
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, names[k][0] === "b" || names[k][0] === "p");
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pictures[k]);
    for (const [key, v] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, map ? gl.NEAREST : gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, map ? gl.NEAREST : gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, key, v);
    tex.set(names[k], t);
    if (k % 3 === 2) await new Promise(requestAnimationFrame);
  }

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const bind = (unit: number, name: string, at: WebGLUniformLocation | null) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex.get(name) ?? null);
    gl.uniform1i(at, unit);
  };
  const drawCar = (name: string, step: number, dark: number, alpha: number) => {
    const shade = PARTS[step]?.shade;
    gl.useProgram(car.pr);
    gl.uniform4fv(car.u("rect"), BASE);
    gl.uniform2f(car.u("move"), 0, 0);
    bind(0, name, car.u("tex"));
    bind(1, shade ? `r${step + 1}` : name, car.u("shade"));
    gl.uniform4fv(car.u("srect"), shade ?? BASE);
    gl.uniform1f(car.u("dark"), shade ? dark : 0);
    gl.uniform1f(car.u("alpha"), alpha);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const drawPart = (i: number, up: number, aside: number, seated: number, solid: boolean) => {
    const p = PARTS[i];
    const x = p.dx * aside;
    const y = p.dy * aside - p.lift * up;
    gl.useProgram(part.pr);
    gl.uniform4fv(part.u("rect"), p.rect);
    gl.uniform2f(part.u("move"), x, y);
    bind(0, `p${i + 1}`, part.u("tex"));
    bind(1, `z${i + 1}`, part.u("depth"));
    gl.uniform4fv(part.u("zrect"), p.z);
    gl.uniform1f(part.u("near"), p.liftz * up + p.dz * aside);
    gl.uniform1f(part.u("seated"), seated);
    gl.uniform1f(part.u("solid"), solid ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const draw = (q: number, rise: number) => {
    if (gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const on = Math.min(PART_COUNT, Math.floor(q + 1e-6));
    if (on >= PART_COUNT) {
      drawCar(`b${PART_COUNT}`, PART_COUNT, 0, 1);
      return;
    }
    const h = height(on, q, rise);
    const mm = h.up * PARTS[on].lift_mm;
    const seated = Math.pow(1 - clamp(mm / 95), 2);
    drawCar(`b${on}`, on, seated, 1);
    drawPart(on, h.up, h.aside, seated, false);
    // The last hair's breadth: hand over to the picture of the car with the part on.
    const settle = clamp((q - on - 0.86) / 0.14);
    if (settle > 0) drawCar(`b${on + 1}`, PART_COUNT, 0, settle);
    for (let i = on + 1; i < PART_COUNT; i++) {
      const g = height(i, q, rise);
      drawPart(i, g.up, g.aside, 0, true);
    }
  };

  const resize = () => {
    const w = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 3);
    const most = size === "l" ? 1600 : 1000;
    canvas.width = Math.max(1, Math.round(Math.min(w, most)));
    canvas.height = Math.max(1, Math.round(canvas.width / STAGE_ASPECT));
  };
  resize();
  return {
    draw,
    resize,
    destroy: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}
