import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState, type MouseEvent } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Br, PageTop } from "@/components/PageTop";
import { SponsorWall } from "@/components/SponsorWall";
import { CONTACT_EMAIL, pageHead } from "@/lib/meta";
import { loadFinance, usDate, usd2, type FinanceSummary } from "@/lib/finance";
import { runtimeSecret } from "@/lib/runtime-env";
import { SEASON_GOAL, SEASON_LEFT, SEASON_MET, SEASON_RAISED, usd } from "@/lib/season";
import { EXT } from "@/lib/site";
import sideL from "@/assets/car/side-l.webp";
import sideS from "@/assets/car/side-s.webp";

/** Reads the Spending dashboard in Notion on the server; never throws (falls back to the snapshot). */
const getFinance = createServerFn({ method: "GET" }).handler(async () =>
  loadFinance(runtimeSecret("NOTION_TOKEN")),
);

export const Route = createFileRoute("/donate")({
  head: () =>
    pageHead({
      path: "/donate",
      title: "Donate to Atlas Autoware",
      description: "PayPal, donor-advised fund, employer match or check. EIN 88-3747265.",
    }),
  loader: () => getFinance(),
  staleTime: 5 * 60 * 1000,
  component: DonatePage,
});

// PayPal ignores "amount" on hosted-button links (hosted_button_id=88VLJ6TS6554Q opened at $0), so
// the links address the account directly by merchant id, which does prefill the amount.
const PAYPAL =
  "https://www.paypal.com/donate?business=HQFCMZTVVTKWG&currency_code=USD&item_name=Atlas%20Autoware&amount=";
const PPGF = "https://www.paypal.com/fundraiser/charity/4692391";
const CONTACT = CONTACT_EMAIL;

const AMOUNTS = [25, 50, 100, 250, 500, 1000];
const DEFAULT_AMOUNT = "50";

/** A positive dollar amount with at most two decimals, or null. Accepts "$1,000" and "75.5". */
function parseAmount(raw: string): number | null {
  const cleaned = raw.trim().replace(/^\$/, "").replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return n > 0 ? n : null;
}

const paypalHref = (amount: number) => `${PAYPAL}${encodeURIComponent(String(amount))}`;

function GiveForm() {
  const [preset, setPreset] = useState(DEFAULT_AMOUNT);
  const [custom, setCustom] = useState("");
  const [useCustom, setUseCustom] = useState(false);

  const isCustom = useCustom && custom.trim() !== "";
  const amount = isCustom ? parseAmount(custom) : Number(preset);
  const showError = isCustom && amount === null;

  const blockInvalid = (event: MouseEvent<HTMLAnchorElement>) => {
    if (amount === null) event.preventDefault();
  };

  return (
    <div className="give">
      <h2 className="aa-title">Give with PayPal</h2>

      <fieldset className="amounts">
        <legend className="sr-only">Amount</legend>
        {AMOUNTS.map((n) => (
          <label key={n}>
            <input
              type="radio"
              name="amount"
              value={String(n)}
              checked={!isCustom && preset === String(n)}
              onChange={() => {
                setPreset(String(n));
                setUseCustom(false);
              }}
            />
            <span>{usd(n)}</span>
          </label>
        ))}
      </fieldset>

      <div className="give__other">
        <label htmlFor="custom-amount">Or another amount, in US dollars</label>
        <input
          id="custom-amount"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={custom}
          aria-invalid={showError ? true : undefined}
          aria-describedby={showError ? "custom-amount-error" : undefined}
          onChange={(event) => {
            setCustom(event.target.value);
            setUseCustom(true);
          }}
        />
        {showError ? (
          <p id="custom-amount-error" className="give__error" role="alert">
            Enter an amount above $0, like 75 or 75.50.
          </p>
        ) : null}
      </div>

      {/* Keep the state notice and the checkbox below word for word. */}
      <div className="give__notice" role="note">
        Atlas Autoware is a registered 501(c)(3), but it is not yet registered to solicit charitable
        contributions in every state. We cannot accept donations from residents of California,
        Illinois, Mississippi, New Hampshire, New York, North Dakota, Oklahoma, Oregon, or Utah, or
        from outside the United States. If that includes you, please email{" "}
        <a href={`mailto:${CONTACT}`} className="aa-link">
          {CONTACT}
        </a>{" "}
        before giving.
      </div>

      {/* Kept as on the previous site: the box records the donor's confirmation and does not
          block the link. Whether it should gate the button is an open decision for the board. */}
      <label className="give__check">
        <input type="checkbox" />
        <span>I confirm I am a U.S. resident and not a resident of any state listed above.</span>
      </label>

      <a
        href={amount === null ? undefined : paypalHref(amount)}
        {...EXT}
        role={amount === null ? "link" : undefined}
        aria-disabled={amount === null ? true : undefined}
        aria-describedby={amount === null ? "custom-amount-error" : undefined}
        tabIndex={amount === null ? 0 : undefined}
        onClick={blockInvalid}
        className="aa-btn aa-btn--pay"
      >
        {amount === null ? "Donate with PayPal" : `Donate ${usd(amount)} with PayPal`}
      </a>

      <p className="aa-small aa-grey give__after">
        You’ll complete your donation on PayPal, and PayPal will email you a receipt. Atlas Autoware
        is a registered 501(c)(3) nonprofit, so your donation is tax-deductible. Our EIN is
        88-3747265.
      </p>
    </div>
  );
}

/* ---------- Where it has gone: live from the Spending dashboard in Notion ---------- */

function Spent({ finance }: { finance: FinanceSummary }) {
  const bank = finance.balances[0];
  return (
    <section className="aa-sec aa-white">
      <div className="aa-wrap aa-grid two">
        <h2 className="aa-head">
          Where it
          <Br />
          has gone.
        </h2>
        <div>
          <p>
            Spent from {usDate(finance.since)} to {usDate(finance.through)}: {usd2(finance.total)}.
            {finance.live ? " This table is read live from our books." : " This is from our books."}
          </p>
          <table className="aa-table spent">
            <caption>
              {bank
                ? `Cash on hand: ${usd2(bank.balance)} in the bank on ${usDate(bank.asOf)}. `
                : ""}
              Gifts are counted before PayPal’s fee; the fee is the processing line above.
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              {finance.categories.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}</th>
                  <td className="num">{usd2(c.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const LEVELS = [
  {
    price: 250,
    name: "Pit Crew",
    get: "Your name on our sponsor wall.",
    cta: "Give $250 with PayPal",
    href: paypalHref(250),
  },
  {
    price: 1000,
    name: "Co-Pilot",
    get: "The wall, and your logo on the car.",
    cta: "Give $1,000 with PayPal",
    href: paypalHref(1000),
  },
  {
    price: 5000,
    name: "Title Partner",
    get: "Talk to us.",
    cta: "Email us",
    href: `mailto:${CONTACT}`,
  },
];

function DonatePage() {
  const finance = Route.useLoaderData();

  return (
    <>
      <Nav />
      <main id="main">
        <PageTop
          title={
            SEASON_MET ? (
              "We made it."
            ) : (
              <>
                We’re {usd(SEASON_LEFT)}
                <Br />
                short.
              </>
            )
          }
          lead={
            SEASON_MET
              ? `${usd(SEASON_RAISED)} of this season’s ${usd(SEASON_GOAL)} is in. Anything more goes to the car’s parts and the next trip. No one is paid.`
              : `This season’s goal is ${usd(SEASON_GOAL)} and ${usd(SEASON_RAISED)} has come in. The rest will pay for the car’s remaining parts and the trip to the next race. No one is paid.`
          }
        />

        <section id="give" className="aa-white donate">
          <div className="aa-wrap aa-grid">
            <GiveForm />
            <figure className="quote">
              {/* Team quote, verified Oct 2026: keep the words unchanged. */}
              <blockquote>
                “Last year a donor we’d never met covered our entry fee two days before the
                deadline. We wouldn’t have competed without it. So, yeah, this stuff really matters
                to us.”
              </blockquote>
            </figure>
          </div>
        </section>

        <section id="sponsoring" className="aa-red levels">
          <div className="aa-wrap levels__head">
            <h2 className="aa-head">
              Put your name
              <Br />
              on it.
            </h2>
          </div>
          <img
            className="levels__pic"
            src={sideS}
            srcSet={`${sideS} 1200w, ${sideL} 2400w`}
            sizes="(max-width: 899px) 130vw, 72vw"
            width={2400}
            height={1000}
            loading="lazy"
            decoding="async"
            alt="Render of the car from its right side, nose to the right."
          />
          <ul className="aa-wrap levels__list">
            {LEVELS.map((l) => (
              <li key={l.name}>
                <p className="aa-name">{usd(l.price)}</p>
                <h3 className="aa-sub">{l.name}</h3>
                <p>{l.get}</p>
                <p>
                  <a
                    href={l.href}
                    className="aa-link aa-link--strong"
                    {...(l.href.startsWith("http") ? EXT : {})}
                  >
                    {l.cta}
                  </a>
                </p>
              </li>
            ))}
          </ul>
          <p className="aa-wrap aa-small aa-render">Render.</p>
        </section>

        <Spent finance={finance} />

        <section className="aa-sec aa-white aa-sec--tight">
          <div className="aa-wrap">
            <h2 className="aa-head">Other ways to give.</h2>
            <dl className="papers ways">
              <div>
                <dt className="aa-sub">Donor-advised fund</dt>
                <dd>
                  Recommend a grant from Fidelity Charitable, Schwab (DAFgiving360), Vanguard
                  Charitable, or any other DAF. Search for AtlasAutoware or EIN 88-3747265.
                </dd>
              </div>
              <div>
                <dt className="aa-sub">Employer matching</dt>
                <dd>
                  Many employers double gifts through Benevity or YourCause. Look us up in your
                  company’s giving portal by EIN 88-3747265.
                </dd>
              </div>
              <div>
                <dt className="aa-sub">PayPal Giving Fund</dt>
                <dd>
                  We’re on PayPal Giving Fund, so you can raise money for us on Facebook, Instagram,
                  or GoFundMe. See{" "}
                  <a href={PPGF} {...EXT} className="aa-link">
                    our Giving Fund page
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt className="aa-sub">Mail a check</dt>
                <dd>
                  {/* U+2011 non-breaking hyphen keeps "W-9" on one line. */}
                  Payable to Atlas Autoware, 3920 Green Look Court, Fairfax, VA 22033-2725. Need a{" "}
                  {"W\u20119"} or a receipt? Email{" "}
                  <a href={`mailto:${CONTACT}`} className="aa-link">
                    {CONTACT}
                  </a>
                  .
                </dd>
              </div>
            </dl>
            <p className="ways__note">The state notice above applies to every way of giving.</p>
          </div>
        </section>

        <SponsorWall showCta={false} />
      </main>
      <Footer />
    </>
  );
}
