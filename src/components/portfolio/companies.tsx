"use client";

import * as React from "react";
import companiesData from "@/data/companies.json";

const companies = companiesData.list;

export function Companies() {
  const [active, setActive] = React.useState<number | null>(null);
  const current = active === null ? null : companies[active];

  return (
    <section className="pf-companies" id="companies">
      <div className="pf-eyebrow pf-mono">
        <span>Companies I&apos;ve worked with</span>
        <span>({String(companies.length).padStart(2, "0")})</span>
      </div>
      <h2 className="pf-reveal">
        Shipping UI for teams across the <em>Gulf</em>.
      </h2>

      <div className="pf-cflow pf-reveal" onMouseLeave={() => setActive(null)}>
        {companies.map((company, i) => (
          <React.Fragment key={company.domain}>
            {i > 0 && (
              <span className="sep" aria-hidden="true">
                {" / "}
              </span>
            )}
            <a
              className="pf-co"
              href={company.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              {company.name}
              <sup aria-hidden="true">{String(i + 1).padStart(2, "0")}</sup>
            </a>
          </React.Fragment>
        ))}
      </div>

      <div className="pf-cmeta pf-mono" aria-live="polite">
        <span>{current ? `↗ ${current.domain}` : "Hover a company"}</span>
        <span className="pf-ar" lang="ar" dir="rtl">
          {current?.ar}
        </span>
      </div>
    </section>
  );
}
