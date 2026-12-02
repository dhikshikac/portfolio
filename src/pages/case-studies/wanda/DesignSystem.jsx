// Palette rows with hex codes and uses, then type, radius and spacing cards
import { Prose } from './Prose';

export default function DesignSystem({ designSystem }) {
  return (
    <>
      <div className="cs-swatch-groups">
        {designSystem.colorGroups.map((group) => (
          <div key={group.title} className="cs-swatch-group">
            <div>
              <p className="cs-swatch-group-title">{group.title}</p>
              <p className="cs-swatch-group-use">{group.use}</p>
            </div>
            <ul className="cs-swatches cs-swatches--compact">
              {group.colors.map((color) => (
                <li key={color.hex}>
                  <span
                    className="cs-swatch"
                    style={{ background: color.hex }}
                    aria-hidden="true"
                  />
                  <span className="cs-swatch-hex">{color.hex}</span>
                  <span className="cs-swatch-use">{color.shade}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Prose text={designSystem.foundationsIntro} />
      <div className="cs-card-grid cs-card-grid--2 cs-ds">
        <div className="cs-card cs-card--neutral cs-card--titled">
          <h3>
            {designSystem.type.title} · {designSystem.type.font}
          </h3>
          <ul className="cs-ds-type">
            {designSystem.type.styles.map((style) => (
              <li key={style.name}>
                <span
                  className="cs-ds-type-sample"
                  style={{
                    fontWeight: style.weight,
                    // Headlines are scaled down to fit the card but stay larger than body text
                    fontSize: `${style.size > 20 ? Math.round(12 + style.size * 0.21) : style.size}px`,
                  }}
                >
                  {style.name}
                </span>
                <span className="cs-ds-spec">
                  {style.weightName} · {style.size}px · {style.tracking}px
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cs-card cs-card--neutral cs-card--titled">
          <h3>{designSystem.radius.title}</h3>
          <ul className="cs-ds-radius">
            {designSystem.radius.tokens.map((token) => (
              <li key={token.value}>
                <span
                  className="cs-ds-radius-box"
                  style={{ borderRadius: `${Math.min(token.value, 999)}px` }}
                  aria-hidden="true"
                />
                <span className="cs-ds-spec">{token.value}px</span>
                <span className="cs-ds-use">{token.use}</span>
              </li>
            ))}
          </ul>

          <h3 className="cs-ds-subtitle">{designSystem.spacing.title}</h3>
          <ul className="cs-ds-spacing">
            {designSystem.spacing.tokens.map((token) => (
              <li key={token.name}>
                <span className="cs-ds-spec">spacing/{token.name}</span>
                <span className="cs-ds-bar" style={{ width: `${token.value * 2}px` }} aria-hidden="true" />
                <span className="cs-ds-value">{token.value}px</span>
                <span className="cs-ds-use">{token.use}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
