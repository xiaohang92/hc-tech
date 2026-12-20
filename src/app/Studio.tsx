"use client";
import Image from "next/image";
import { useState } from "react";
import { Website, Example } from "./Showcase";
import Dashboard from "./Dashboard";
import { products, retainerProducts } from "@/lib/products";

const labels = [
  "Business website",
  "Online shop",
  "Order tracker",
  "Website repair",
  "Automation",
  "Integrations",
];
const pricing: Record<string, number | null> = {
  "Business website": 590,
  "Online shop": 2490,
  "Website repair": 290,
  "Workflow automation": 890,
  "Order tracker": 2900,
  "Connect two systems": null,
};
export default function Studio() {
  const [filter, setFilter] = useState(0),
    [offer, setOffer] = useState("Help choosing a solution"),
    [pages, setPages] = useState(0);
  function select(name: string) {
    setOffer(name);
    setPages(0);
  }
  const base = pricing[offer];
  const estimate = base
    ? "From RM " + (base + pages * 180).toLocaleString("en-MY")
    : "Custom quote";
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      "Hi Calvin, I found H&C Tech Solution.",
      offer,
      pages && pages + " extra page(s)",
      estimate,
      data.get("task"),
      data.get("budget") && "Budget: " + data.get("budget"),
      "Could you confirm the scope and price?",
    ]
      .filter(Boolean)
      .join("\n");
    location.href =
      "https://wa.me/601111266316?text=" + encodeURIComponent(message);
  }
  return (
    <div className="hc" id="home">
      <nav>
        <a className="brand" href="#home">
          <Image width={34} height={35} src="/hc-tech-mark.png" alt="" />
          H&amp;C Tech Solution
        </a>
        <a href="#pricing">Pricing</a>
        <a href="#portfolio">Our work</a>
        <a href="#about">About</a>
        <a className="btn" href="#brief">
          Get a quote ↗
        </a>
      </nav>
      <main>
        <header>
          <div>
            <span className="eyebrow">
              <span className="dot"></span>Butterworth · Penang, Malaysia
            </span>
            <h1>
              Websites that
              <br />
              <em>win business.</em>
            </h1>
            <p>
              We build websites, online shops and custom software for Malaysian
              businesses.
            </p>
            <div className="actions">
              <a className="btn" href="#pricing">
                See services &amp; prices ↓
              </a>
              <a className="desktopLink under" href="#portfolio">
                See our work ↗
              </a>
            </div>
          </div>
          <Website />
        </header>
        <aside className="trust" aria-label="Working with H&C">
          <span>
            <svg viewBox="0 0 24 24">
              <path d="M4 4h16v12H9l-5 4zM8 8h8M8 12h5" />
            </svg>
            Talk directly to the developers
          </span>
          <span>
            <svg viewBox="0 0 24 24">
              <path d="M3 4h18v16H3zM3 9h18M8 14l3 3 5-5" />
            </svg>
            Agree on cost before we start
          </span>
          <span>
            <svg viewBox="0 0 24 24">
              <path d="M12 5V2l-4 4 4 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8Z" />
            </svg>
            Build on tools you already use
          </span>
        </aside>
        <section id="pricing">
          <h2>
            Services <em>&amp; pricing</em>
          </h2>
          <div role="tablist" aria-label="Services" className="serviceTabs">
            {labels.map((label, i) => (
              <button
                key={label}
                id={"tab" + i}
                role="tab"
                aria-selected={filter === i}
                aria-controls={"panel" + i}
                tabIndex={filter === i ? 0 : -1}
                onClick={(event) => {
                  setFilter(i);
                  const section = event.currentTarget.closest("section");
                  if (section && matchMedia("(max-width: 1024px)").matches) {
                    requestAnimationFrame(() => {
                      const top = section.getBoundingClientRect().top;
                      const panel = document.getElementById("panel" + i);
                      if (
                        top < -8 ||
                        (panel &&
                          panel.getBoundingClientRect().bottom >
                            innerHeight - 12)
                      ) {
                        section.scrollIntoView({
                          block: "start",
                          behavior: matchMedia(
                            "(prefers-reduced-motion: reduce)",
                          ).matches
                            ? "instant"
                            : "smooth",
                        });
                      }
                    });
                  }
                }}
                onKeyDown={(e) => {
                  const next = (
                    {
                      ArrowRight: (i + 1) % 6,
                      ArrowLeft: (i + 5) % 6,
                      Home: 0,
                      End: 5,
                    } as Record<string, number>
                  )[e.key];
                  if (next !== undefined) {
                    e.preventDefault();
                    setFilter(next);
                    document.getElementById("tab" + next)?.focus();
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id="panel0"
            aria-labelledby="tab0"
            hidden={filter !== 0}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Business website</h3>
              <strong>From RM 590</strong>

              <p>Show your work and collect project details in one form.</p>
              <ul className="benefits">
                <li>One mobile-friendly page</li>
                <li>Service prices and coverage</li>
                <li>Enquiries sent to your team</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  A mobile website with service pricing, coverage areas,
                  examples of past jobs and a project enquiry form that sends
                  the brief to your team.
                </p>
                <p>
                  One page, up to five sections. You supply text and images.
                  Includes form testing and one revision.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Business website")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 0 && <Example index={0} />}
          </div>
          <div
            role="tabpanel"
            id="panel1"
            aria-labelledby="tab1"
            hidden={filter !== 1}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Online shop</h3>
              <strong>From RM 2,490</strong>

              <p>Take payments and orders through your own shop.</p>
              <ul className="benefits">
                <li>Up to 10 products</li>
                <li>Online payments and delivery</li>
                <li>Store handover session</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  A WooCommerce storefront with ten products, a delivery rule,
                  one payment gateway and a handover session.
                </p>
                <p>
                  Payment provider approval, transaction fees and product
                  photography excluded.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Online shop")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 1 && <Example index={1} />}
          </div>
          <div
            role="tabpanel"
            id="panel2"
            aria-labelledby="tab2"
            hidden={filter !== 2}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Order tracker</h3>
              <strong>From RM 2,900</strong>

              <p>Give sales and packing one shared order list.</p>
              <ul className="benefits">
                <li>Assign orders to staff</li>
                <li>Track packing and dispatch</li>
                <li>Export orders to CSV</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  One shared web dashboard with an order list, assigned staff,
                  status changes, search and CSV export.
                </p>
                <p>
                  One team and one order process. Migration, inventory sync and
                  accounting integrations quoted separately.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Order tracker")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 2 && (
              <Dashboard quote={() => select("Order tracker")} />
            )}
          </div>
          <div
            role="tabpanel"
            id="panel3"
            aria-labelledby="tab3"
            hidden={filter !== 3}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Website repair</h3>
              <strong>From RM 290</strong>

              <p>Fix a broken form, slow page or mobile layout.</p>
              <ul className="benefits">
                <li>Diagnose one issue</li>
                <li>Up to two hours of repairs</li>
                <li>Check the fix with you</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  Show us a broken form, a mobile layout problem or a slow page.
                  We check the cause and agree on one fix before work starts.
                </p>
                <p>
                  One agreed issue, up to two hours. Larger repairs need a
                  separate quote.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Website repair")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 3 && <Example index={3} />}
          </div>
          <div
            role="tabpanel"
            id="panel4"
            aria-labelledby="tab4"
            hidden={filter !== 4}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Workflow automation</h3>
              <strong>From RM 890</strong>

              <p>Send new enquiries to the right person automatically.</p>
              <ul className="benefits">
                <li>Capture requests from a form</li>
                <li>Flag missing details</li>
                <li>Notify your team by email</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  Connect one form to one spreadsheet, check for missing details
                  and notify the right team member by email.
                </p>
                <p>
                  One workflow using existing accounts. Paid apps and ongoing
                  API charges excluded.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Workflow automation")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 4 && <Example index={4} />}
          </div>
          <div
            role="tabpanel"
            id="panel5"
            aria-labelledby="tab5"
            hidden={filter !== 5}
            className="productStage"
          >
            <div className="productCopy">
              <h3>Connect two systems</h3>
              <strong>Scoped quote</strong>

              <p>Enter each sale once and sync it across systems.</p>
              <ul className="benefits">
                <li>Review both systems</li>
                <li>Match the fields you need</li>
                <li>Test a transaction together</li>
              </ul>
              <details>
                <summary>What’s included?</summary>
                <p>
                  We review your existing software and APIs, map the fields and
                  agree on a test transaction before building a connection.
                </p>
                <p>
                  For e-invoicing, we can scope data handoff to your existing
                  provider. Confirm tax requirements with your adviser.
                </p>
              </details>
              <a
                className="btn"
                onClick={() => select("Connect two systems")}
                href="#brief"
              >
                Get a quote ↗
              </a>
            </div>
            {filter === 5 && <Example index={5} />}
          </div>
        </section>
        <section className="split" id="portfolio">
          <div>
            <span className="eyebrow">Selected work · Online shop</span>
            <h2>
              Eastmate <em>Coffee</em>
            </h2>
            <p>
              We built a WooCommerce shop where customers can browse coffee, ask
              a question on WhatsApp and check out on their phone.
            </p>
            <a className="btn" href="https://eastmatecoffee.com/">
              Visit Eastmate Coffee ↗
            </a>
          </div>
          <div className="storeView">
            <div className="storeBar">
              <span>● ● ●</span>eastmatecoffee.com
            </div>
            <a href="https://eastmatecoffee.com/">
              <Image
                unoptimized
                className="case"
                width="1152"
                height="1085"
                loading="lazy"
                alt="Visit Eastmate Coffee storefront"
                src="/eastmate-preview.webp"
              />
            </a>
          </div>
        </section>
        <section id="about">
          <div className="processIntro">
            <div>
              <span className="eyebrow">How we work</span>
              <h2>
                From idea to <em>launch.</em>
              </h2>
            </div>
            <p>
              Work directly with Calvin and Wei Hang, from the first
              conversation to handover.
            </p>
          </div>
          <ol className="journey">
            <li>
              <span>01</span>
              <h3>Show us the problem</h3>
              <p>Share a link or a task that slows you down.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Agree on a plan</h3>
              <p>
                Choose what fits your budget and confirm the price and timeline.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Try the preview</h3>
              <p>
                Test the main steps on your own device and tell us what to
                adjust.
              </p>
            </li>
            <li>
              <span>04</span>
              <h3>Go live</h3>
              <p>Approve the launch and learn how to manage your site.</p>
            </li>
          </ol>
        </section>
        <div className="questions">
          <details>
            <summary>Frequently asked questions</summary>
            <div>
              <details>
                <summary>What should I prepare?</summary>
                <p>
                  A link to your page or a short example of a task you repeat is
                  enough. Remove customer names and private data before sharing
                  screenshots.
                </p>
              </details>
              <details>
                <summary>Can you work with our current system?</summary>
                <p>
                  Yes, where the software allows it. Share the product name and
                  the task you want to automate. We’ll check integration options
                  before quoting.
                </p>
              </details>
              <details>
                <summary>What if I have a smaller budget?</summary>
                <p>
                  Tell us the budget first. A single enquiry page or a fix to an
                  existing site may solve the problem without a full rebuild.
                </p>
              </details>
              <details>
                <summary>Can I ask in Bahasa Malaysia?</summary>
                <p>
                  Ya. Terangkan jenis perniagaan anda dan masalah yang ingin
                  diselesaikan melalui WhatsApp.
                </p>
              </details>
            </div>
          </details>
        </div>
        <section id="brief" className="split">
          <div>
            <span className="eyebrow">Project calculator</span>
            <h2>What will it cost?</h2>
            <p>
              Choose a service to see your estimate. Calvin will confirm the
              final price with you.
            </p>
            <div className="quoteSheet" aria-live="polite">
              <div>
                <b>{offer}</b>
                <span>{base ? "RM " + base.toLocaleString("en-MY") : ""}</span>
              </div>
              {pages > 0 && (
                <div>
                  <span>
                    {pages} extra {pages === 1 ? "page" : "pages"}
                  </span>
                  <span>RM {(pages * 180).toLocaleString("en-MY")}</span>
                </div>
              )}
              <strong key={estimate}>{estimate}</strong>
              <small>
                Hosting, domains, licences and payment fees are separate.
              </small>
            </div>
            <a className="under" href="mailto:calvin@hctechsolution.com">
              Email Calvin instead ↗
            </a>
          </div>
          <form className="form" onSubmit={send}>
            <label>
              What do you need?
              <select
                id="offer"
                value={offer}
                onChange={(e) => select(e.target.value)}
              >
                <option>Help choosing a solution</option>
                <option value="Business website">Business website</option>
                <option value="Website repair">Website repair</option>
                <option value="Online shop">Online shop</option>
                <option value="Workflow automation">Workflow automation</option>
                <option value="Order tracker">Order tracker</option>
                <option value="Connect two systems">Connect two systems</option>
                <option>Other custom software</option>
              </select>
            </label>
            {["Business website", "Online shop"].includes(offer) && (
              <label>
                Extra content pages · RM 180 each
                <select
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                >
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
            )}
            <strong id="price" aria-live="polite">
              {estimate}
            </strong>
            <small id="fees">
              Indicative only. Hosting, domain, licences and payment fees
              excluded.
            </small>
            <br />
            <label>
              Your business or task (optional)
              <input
                name="task"
                maxLength={280}
                placeholder="e.g. I run a repair shop in Penang"
              />
            </label>
            <label>
              Budget in RM (optional)
              <select name="budget">
                <option value="">Still deciding</option>
                <option>Under RM 1,000</option>
                <option>RM 1,000–3,000</option>
                <option>RM 3,000–8,000</option>
                <option>Above RM 8,000</option>
              </select>
            </label>
            <button className="btn" type="submit">
              Open WhatsApp ↗
            </button>
            <small>
              Review the estimate and your details in WhatsApp before sending.
            </small>
          </form>
        </section>
        <section className="existing">
          <details>
            <summary>Need ongoing maintenance or development?</summary>
            <p>
              For ongoing support, choose a monthly plan and contact us to agree
              on coverage and response times.
            </p>
            {retainerProducts.map((plan) => (
              <div key={plan.name}>
                <h3>
                  {plan.name} · ${plan.price.toLocaleString("en-US")}
                  {plan.periodLabel}
                </h3>
                <p>{plan.features.join(" · ")}</p>
                <a className="under support" href={plan.ctaHref}>
                  Ask about {plan.name} ↗
                </a>
              </div>
            ))}
          </details>
          <details>
            <summary>Already agreed on a package? Pay with Stripe</summary>
            <p>
              Choose the package confirmed by our team. These fixed packages are
              separate from the RM estimates above. Check the currency and total
              before paying.
            </p>
            {products.map((p) => (
              <a
                className="under package"
                key={p.name}
                href={"/product?name=" + encodeURIComponent(p.name)}
              >
                {p.name} ↗
              </a>
            ))}
          </details>
        </section>
      </main>
      <div className="closing">
        <div className="invitation">
          <h2>
            Have a project <em>in mind?</em>
          </h2>
          <a className="btn" href="https://wa.me/601111266316">
            Chat with Calvin ↗
          </a>
        </div>
        <footer>
          <a href="#home">H&amp;C Tech Solution ↑</a>
          <a href="mailto:weihang@hctechsolution.com">
            weihang@hctechsolution.com
          </a>
          <a href="https://wa.me/601111266316">+60 11 1126 6316 ↗</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/learnmore">About us</a>
          <a href="/contactus">Contact</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/terms-of-service">Terms</a>
        </footer>
      </div>
    </div>
  );
}
