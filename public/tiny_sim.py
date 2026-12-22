"""A tiny race track for your own driver. Plain Python 3, nothing to install.

    python tiny_sim.py

Change drive() below and run it again. It prints how the lap went and saves lap.html,
a picture of the path your car took. Open that in a browser.

From Atlas Autoware, atlasautoware.org. Copy it, change it, share it.
"""
import math


def drive(scan, speed):
    """Called 20 times a second.

    scan:  271 distances in meters, one per degree. scan[0] is 135 degrees to the right,
           scan[135] is straight ahead, scan[270] is 135 degrees to the left.
    speed: how fast the car is going, in meters a second.
    Return a steering angle in radians (positive is left) and the speed you want.
    """
    return 0.0, 1.0


# ---------------------------------------------------------------- the track and the car
MIDDLE = [(0, 0), (4, -0.3), (7.6, 0.4), (9.4, 2.6), (8.6, 5.2), (6.0, 5.6), (4.6, 4.2),
          (2.6, 3.6), (1.4, 5.2), (-0.8, 6.8), (-3.4, 6.0), (-4.2, 3.2), (-3.0, 0.8)]
HALF_WIDTH = 0.95          # meters from the middle of the track to a wall
WHEELBASE = 0.33           # meters between the axles, like our car
HALF_CAR = 0.15            # half as wide as our car
MOST_STEER = 0.36          # radians: as far as our front wheels turn
STEP = 0.05                # seconds between calls to drive()


def smooth_loop(points, each=16):
    """A smooth closed line through the points."""
    out, n = [], len(points)
    for i in range(n):
        a, b, c, d = (points[(i + k) % n] for k in (-1, 0, 1, 2))
        for s in range(each):
            t = s / each
            out.append(tuple(
                0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t
                       + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return out


def beside(line, how_far):
    """The same line, moved sideways."""
    out, n = [], len(line)
    for i in range(n):
        (x0, y0), (x1, y1) = line[i - 1], line[(i + 1) % n]
        size = math.hypot(x1 - x0, y1 - y0)
        out.append((line[i][0] - (y1 - y0) / size * how_far, line[i][1] + (x1 - x0) / size * how_far))
    return out


LINE = smooth_loop(MIDDLE)
WALLS = [beside(LINE, HALF_WIDTH), beside(LINE, -HALF_WIDTH)]
SEGMENTS = [(w[i - 1], w[i]) for w in WALLS for i in range(len(w))]


def look(x, y, heading):
    """What the lidar would see from here."""
    near = [s for s in SEGMENTS]
    scan = []
    for degree in range(-135, 136):
        a = heading + math.radians(degree)
        dx, dy, best = math.cos(a), math.sin(a), 16.0
        for (x1, y1), (x2, y2) in near:
            ex, ey = x2 - x1, y2 - y1
            cross = dx * ey - dy * ex
            if cross:
                t = ((x1 - x) * ey - (y1 - y) * ex) / cross
                u = ((x1 - x) * dy - (y1 - y) * dx) / cross
                if 0 < t < best and 0 <= u <= 1:
                    best = t
        scan.append(round(best, 3))
    return scan


def race(driver=drive, laps=1, limit=90.0, keep=None):
    """Drive until the laps are done, the car hits something, or time runs out."""
    (x, y), heading = LINE[0], math.atan2(LINE[1][1] - LINE[0][1], LINE[1][0] - LINE[0][0])
    speed = clock = 0.0
    n, at, gone, path = len(LINE), 0, 0, [(x, y)]
    while clock < limit:
        scan = look(x, y, heading)
        steer, wanted = driver(scan, speed)
        if keep is not None:
            keep.append((x, y, heading, speed, steer, scan))
        steer = max(-MOST_STEER, min(MOST_STEER, steer))
        speed += max(-6 * STEP, min(4 * STEP, wanted - speed))     # it can't change speed at once
        x += speed * math.cos(heading) * STEP
        y += speed * math.sin(heading) * STEP
        heading += speed / WHEELBASE * math.tan(steer) * STEP
        clock += STEP
        path.append((x, y))
        nearest = min(range(at - 6, at + 7), key=lambda i: math.dist((x, y), LINE[i % n]))
        gone, at = gone + nearest - at, nearest
        if math.dist((x, y), LINE[at % n]) > HALF_WIDTH - HALF_CAR:
            return "crash", clock, gone / n, path
        if gone >= laps * n:
            return "finished", clock, laps, path
    return "out of time", clock, gone / n, path


def picture(path, name="lap.html"):
    line = lambda pts: " ".join(f"{px:.2f},{-py:.2f}" for px, py in pts)
    walls = "".join(f'<polygon points="{line(w)}" fill="none" stroke="#fff" stroke-width=".06"/>' for w in WALLS)
    with open(name, "w") as f:
        f.write(f'<body style="margin:0;background:#dc2626"><svg viewBox="-6 -9 17 11" style="width:100vw;height:100vh">'
                f'{walls}<polyline points="{line(path)}" fill="none" stroke="#1d1d1b" stroke-width=".1"/></svg>')


if __name__ == "__main__":
    how, seconds, laps, path = race()
    print(f"{how} after {seconds:.1f} seconds and {laps:.0%} of a lap")
    picture(path)
