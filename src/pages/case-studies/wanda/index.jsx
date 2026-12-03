import {
  CaseStudyFigure,
  CaseStudyLayout,
  CaseStudySection,
  CaseStudyVideo,
} from '../caseStudyComponents';
import DesignSystem from './DesignSystem';
import { Prose } from './Prose';
import { images, wandaCopy, wandaMeta } from './wandaContent';

// Screens or boards side by side
function ImageRow({ items, className = '', zoomable = true }) {
  return (
    <div className={`cs-image-row ${className}`.trim()}>
      {items.map((item) => (
        <CaseStudyFigure
          key={item.image}
          label={item.label}
          zoomHint={item.zoomHint}
          src={images[item.image]}
          alt={item.alt}
          zoomable={zoomable}
          zoomSrc={item.zoom}
          className="cs-figure--board"
        />
      ))}
    </div>
  );
}

function TitledCards({ items }) {
  return (
    <div className="cs-card-grid cs-card-grid--3">
      {items.map((item) => (
        <div key={item.title} className="cs-card cs-card--neutral cs-card--titled">
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function WandaCaseStudy() {
  const {
    context,
    finalPrototype,
    userResearch,
    pivot,
    ideation,
    midfi,
    designSystem,
    hifi,
    reflection,
  } = wandaCopy;
  const { competitors, users } = userResearch;

  return (
    <CaseStudyLayout
      ariaLabel={`${wandaMeta.title} case study`}
      cover={images.hero}
      heroTitle={wandaMeta.title}
      overviewName={wandaMeta.title}
      overviewType={wandaMeta.subtitle}
      overviewParagraphs={wandaMeta.overview}
      role={wandaMeta.role}
      team={wandaMeta.team}
      timeline={wandaMeta.timeline}
      skills={wandaMeta.skills}
    >
      <CaseStudySection label="Context">
        <h2 className="cs-heading">{context.title}</h2>
        <blockquote className="cs-task">{context.statement}</blockquote>
        <Prose text={context.paragraphs} />
      </CaseStudySection>

      <CaseStudySection label="Final Prototype">
        <h2 className="cs-heading">{finalPrototype.title}</h2>
        <Prose text={finalPrototype.paragraphs} />
        {finalPrototype.videos.map((video) => (
          <div key={video.src} className="cs-labeled-figure">
            <p className="cs-figure-label">{video.title}</p>
            <CaseStudyVideo src={video.src} label={video.label} className="cs-figure--window" />
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection label="User Research">
        <h2 className="cs-heading">{competitors.title}</h2>
        <Prose text={competitors.paragraphs} />
        <CaseStudyFigure
          label={competitors.label}
          zoomHint={competitors.zoomHint}
          src={images.competitors}
          alt={competitors.alt}
          zoomable
          zoomSrc={competitors.zoom}
          className="cs-figure--board"
        />
        <TitledCards items={competitors.items} />

        <h3 className="cs-heading cs-heading--spaced">{users.title}</h3>
        <Prose text={users.paragraphs} />
        <p className="cs-subheading">{users.insightsIntro}</p>
        <TitledCards items={users.insights} />
      </CaseStudySection>

      <CaseStudySection label="Pivot">
        <h2 className="cs-heading">{pivot.title}</h2>
        <Prose text={pivot.paragraphs[0]} />
        <ImageRow items={pivot.sketches} className="cs-image-row--4" zoomable={false} />
        <Prose text={pivot.paragraphs[1]} />
      </CaseStudySection>

      <CaseStudySection label="Ideation">
        <h2 className="cs-heading">{ideation.title}</h2>
        <p className="cs-subheading">{ideation.hmwIntro}</p>
        <ul className="cs-prose-list">
          {ideation.hmws.map((hmw) => (
            <li key={hmw}>{hmw}</li>
          ))}
        </ul>
        <Prose text={ideation.paragraphs} />
        <ImageRow items={ideation.sketches} />
      </CaseStudySection>

      <CaseStudySection label="AI Exploration">
        <h2 className="cs-heading">{midfi.title}</h2>
        <Prose text={midfi.paragraphs} />
        <CaseStudyFigure
          label={midfi.board.label}
          src={images[midfi.board.image]}
          alt={midfi.board.alt}
          className="cs-figure--board"
        />
      </CaseStudySection>

      <CaseStudySection label="Design System">
        <h2 className="cs-heading">{designSystem.title}</h2>
        <Prose text={designSystem.paragraphs} />

        <DesignSystem designSystem={designSystem} />

        <ImageRow items={designSystem.comparison} />
        <Prose text={designSystem.outro} />
      </CaseStudySection>

      <CaseStudySection label="High-Fidelity">
        <h2 className="cs-heading">{hifi.title}</h2>
        <Prose text={hifi.paragraphs} />

        {hifi.subsections.map((subsection) => (
          <div key={subsection.label} className="cs-showcase">
            <h3 className="cs-heading cs-heading--spaced">{subsection.label}</h3>
            {subsection.images && subsection.textBeside ? (
              // Narrow panels: the row sits beside the text instead of filling the width
              <div className="cs-media-split cs-media-split--text">
                <ImageRow
                  items={subsection.images}
                  className={subsection.rowClass}
                  zoomable={subsection.zoomable ?? true}
                />
                <Prose text={subsection.description} />
              </div>
            ) : subsection.images ? (
              // Several screens: side by side, with the text underneath
              <>
                <ImageRow
                  items={subsection.images}
                  className={subsection.rowClass}
                  zoomable={subsection.zoomable ?? true}
                />
                <Prose text={subsection.description} />
              </>
            ) : (
              <div className="cs-media-split cs-media-split--text">
                <CaseStudyFigure
                  src={images[subsection.image]}
                  alt={subsection.alt}
                  zoomable
                  className="cs-figure--board"
                />
                <Prose text={subsection.description} />
              </div>
            )}
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection label="Final Thoughts">
        <h2 className="cs-heading">{reflection.title}</h2>
        <Prose text={reflection.paragraphs} />
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
