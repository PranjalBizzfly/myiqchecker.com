import { MdText } from "./md-footer";

/**
 * The footer's bottom strip, identical on every page and on the /myiqchecker landing footer:
 * copyright, "Made with Mango Engine.AI", and the not-a-clinical-assessment disclaimer.
 * Uses theme tokens only, so it reads correctly in bright and dark mode (and on .on-panel footers).
 */
export const MADE_WITH = { label: "Mango Engine.AI", href: "https://mengo.si" };

export function FooterBottom() {
  return (
    <div className="sf-bottom">
      <p className="sf-bottom-row">
        <span><MdText part="copyright" builtIn="© {year} MyIQChecker. All Rights Reserved." /></span>
        <span className="sf-made">
          Made with{" "}
          <a href={MADE_WITH.href} target="_blank" rel="noopener noreferrer">{MADE_WITH.label}</a>
        </span>
      </p>
    </div>
  );
}
