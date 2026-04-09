import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { GrowthBackground } from "./GrowthBackground";
import { Section } from "../ui/Section";
import { Title } from "../ui/Title";
import { Text } from "../ui/Text";
import { Eyebrow } from "../ui/Eyebrow";
import { ctaBlock } from "../../content/footer";

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-stone-900/30 underline-offset-2 transition-colors hover:text-stone-900 hover:decoration-stone-900/50"
    >
      {children}
    </a>
  );
}

export function SiteFooter({ hideCta = false }: { hideCta?: boolean }) {
  return (
    <footer>
      {/* CTA */}
      {!hideCta && (
        <Section>
          <Reveal>
            <div className="relative overflow-hidden rounded-lg bg-stone-100 px-8 py-14 text-center md:px-16 md:py-20">
              <GrowthBackground />
              <div className="relative">
                <Eyebrow>{ctaBlock.eyebrow}</Eyebrow>
                <Title size="md" className="mx-auto mt-4 max-w-xl">
                  {ctaBlock.headline}
                </Title>
                <Text className="mx-auto mt-4 max-w-lg">{ctaBlock.body}</Text>
                <div className="mt-8 inline-flex">
                  <Link
                    to={ctaBlock.buttonHref}
                    className="inline-flex w-auto items-center justify-center rounded bg-blue-900 px-5 py-2.5 text-xs font-bold tracking-widest text-white! transition-colors hover:bg-blue-600"
                  >
                    {ctaBlock.buttonLabel}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      )}

      {/* Footer */}
      <section className="border-t border-stone-200 bg-stone-100">
        <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
          <Reveal>
            <div className="space-y-4 text-xs leading-5 text-stone-900/50">
              <p>
                LPL{" "}
                <FooterLink href="https://www.lpl.com/content/dam/lpl-www/documents/disclosures/lpl-financial-relationship-summary.pdf">
                  Financial Form CRS
                </FooterLink>
              </p>

              <p>
                Check the background of your financial professional on FINRA's{" "}
                <FooterLink href="https://brokercheck.finra.org/">
                  BrokerCheck
                </FooterLink>
                .
              </p>

              <p>
                The content is developed from sources believed to be providing
                accurate information. The information in this material is not
                intended as tax or legal advice. Please consult legal or tax
                professionals for specific information regarding your individual
                situation. The opinions expressed and material provided are for
                general information, and should not be considered a solicitation
                for the purchase or sale of any security.
              </p>

              <p>
                We take protecting your data and privacy very seriously. As of
                January 1, 2020 the{" "}
                <FooterLink href="https://oag.ca.gov/privacy/ccpa">
                  California Consumer Privacy Act (CCPA)
                </FooterLink>{" "}
                suggests the following link as an extra measure to safeguard
                your data:{" "}
                <FooterLink href="https://www.sierraapexwealth.com/donotsellmypersonalinformation">
                  Do not sell my personal information
                </FooterLink>
                .
              </p>

              <p>
                Jeff Sinclair is a registered representative with and securities
                offered through LPL Financial. Member{" "}
                <FooterLink href="https://www.finra.org/">FINRA</FooterLink>
                {" & "}
                <FooterLink href="https://www.sipc.org/">SIPC</FooterLink>.
                Investment advice offered through Perennial Investment Advisors,
                a registered investment advisor. Perennial Investment Advisors
                and Sierra Apex Wealth Advisors are separate entities from LPL
                Financial.
              </p>

              <p>
                The LPL Financial registered representative(s) associated with
                this website may discuss and/or transact business only with
                residents of the states in which they are properly registered or
                licensed. No offers may be made or accepted from any resident of
                any other state.
              </p>

              <p>
                Jeff Sinclair | California | 5025 Saint Francis Way, Rocklin CA
                | CA Insurance Lic. #4061526.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </footer>
  );
}
