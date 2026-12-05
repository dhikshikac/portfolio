import { Fragment } from 'react';
import {
  CaseStudyFigure,
  CaseStudyLayout,
  CaseStudySection,
  CaseStudyVideo,
} from '../caseStudyComponents';
import { Prose } from '../wanda/Prose';
import '../ascent/ascent.css';
import '../paper/paper.css';
import './traceform.css';
import { images, traceformCopy, traceformMeta } from './traceformContent';

function TitledCards({ items, columns }) {
  return (
    <div className={`cs-card-grid cs-card-grid--${columns}`}>
      {items.map((item) => (
        <div key={item.title} className="cs-card cs-card--neutral cs-card--titled">
          <h3>
            {item.title}
            {item.self && (
              <span className="tf-self-star" aria-hidden="true">
                ✦
              </span>
            )}
          </h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

// Findings led by their headline number, with what each one changed
function Findings({ items }) {
  return (
    <ol className="tf-findings">
      {items.map((item) => (
        <li key={item.title} className="tf-finding">
          <p className="tf-finding-stat">
            {item.stat}
            <span>{item.unit}</span>
          </p>
          <div className="tf-finding-body">
            <p className="tf-finding-text">{item.finding}</p>
            <p className="tf-finding-source">
              <cite>{item.title}</cite> · {item.source}
            </p>
            <p className="tf-finding-led">
              <span aria-hidden="true">→ </span>
              {item.led}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Images side by side at the same height; each can carry a caption
// Close-ups (items with a title) sit smaller and don't open the zoom viewer
function Pair({ items }) {
  return (
    <div className="tf-pair">
      {items.map((item) => (
        <div
          key={item.image}
          className={`tf-pair-item${item.title ? ' tf-pair-item--detail' : ''}`}
          style={{ '--tf-ratio': item.ratio }}
        >
          <CaseStudyFigure
            src={images[item.image]}
            alt={item.alt}
            zoomable={!item.title}
            className="cs-figure--board"
          />
          {item.title && (
            <div className="tf-pair-caption">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Boxes joined by arrows, one per stage
function Flow({ diagram }) {
  return (
    <figure className="asc-diagram" aria-label={diagram.label}>
      <p className="cs-figure-label">{diagram.label}</p>
      <div
        className="asc-diagram-row"
        style={{ '--asc-cols': diagram.nodes.map(() => 'minmax(0, 1fr)').join(' 32px ') }}
      >
        {diagram.nodes.map((node, i) => (
          <Fragment key={node.title}>
            {i > 0 && <span className="asc-arrow" aria-hidden="true" />}
            <div className="cs-card cs-card--neutral asc-node">
              <h3>{node.title}</h3>
              {node.body && <p>{node.body}</p>}
            </div>
          </Fragment>
        ))}
      </div>
    </figure>
  );
}

// Paired bars per measure, scored out of 5
function Results({ results }) {
  return (
    <figure className="tf-results">
      <p className="cs-figure-label">{results.label}</p>
      <ul className="tf-legend" aria-hidden="true">
        <li className="tf-legend--a">{results.legend.a}</li>
        <li className="tf-legend--b">{results.legend.b}</li>
      </ul>
      <dl className="tf-bars">
        {results.rows.map((row) => (
          <div key={row.name} className="tf-bar-group">
            <dt>{row.name}</dt>
            <dd className="tf-bar-pair">
              {[
                ['a', row.a],
                ['b', row.b],
              ].map(([key, value]) => (
                <span key={key} className={`tf-bar tf-bar--${key}`}>
                  <span className="tf-bar-track">
                    <span className="tf-bar-fill" style={{ width: `${(value / 5) * 100}%` }} />
                  </span>
                  <span className="tf-bar-value">
                    <span className="tf-sr">{results.legend[key]}: </span>
                    {value.toFixed(2)}
                  </span>
                </span>
              ))}
            </dd>
            {row.statement && (
              <dd className="tf-bar-statement">
                “{row.statement.text}”{' '}
                <span className="tf-bar-statement-scores">
                  {row.statement.a.toFixed(1)} vs {row.statement.b.toFixed(1)}
                  {row.statement.reverse && ', lower is better'}
                </span>
              </dd>
            )}
            {row.note && <dd className="tf-bar-note">{row.note}</dd>}
          </div>
        ))}
      </dl>
    </figure>
  );
}

// Notes from the evaluation, one column per tool
function Voices({ voices }) {
  return (
    <div className="tf-voices">
      <p className="cs-figure-label">{voices.label}</p>
      <div className="tf-voices-grid">
        {voices.groups.map((group) => (
          <div key={group.title} className="tf-voices-group">
            <h3>{group.title}</h3>
            {group.quotes.map((quote) => (
              <figure key={quote.text} className="tf-voice">
                <blockquote>“{quote.text}”</blockquote>
                <figcaption>
                  {quote.who}
                  {quote.self && (
                    <span className="tf-self-star" aria-hidden="true">
                      ✦
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TraceformCaseStudy() {
  const {
    context,
    finalProduct,
    literature,
    research,
    ideation,
    iteration,
    howItWorks,
    built,
    evaluation,
    reflection,
  } = traceformCopy;

  return (
    <CaseStudyLayout
      ariaLabel={`${traceformMeta.title} case study`}
      cover={images.hero}
      heroTitle={traceformMeta.title}
      overviewName={traceformMeta.title}
      overviewType={traceformMeta.subtitle}
      overviewParagraphs={traceformMeta.overview}
      role={traceformMeta.role}
      team={traceformMeta.team}
      timeline={traceformMeta.timeline}
      skills={traceformMeta.skills}
      link={traceformMeta.link}
    >
      <CaseStudySection label="Context">
        <h2 className="cs-heading">{context.title}</h2>
        <blockquote className="cs-task">{context.statement}</blockquote>
        <Prose text={context.paragraphs} />
      </CaseStudySection>

      <CaseStudySection label="Final Product">
        <h2 className="cs-heading">{finalProduct.title}</h2>
        <Prose text={finalProduct.paragraphs} />
        <div className="cs-labeled-figure">
          <p className="cs-figure-label">{finalProduct.video.title}</p>
          <CaseStudyVideo
            src={finalProduct.video.src}
            poster={finalProduct.video.poster}
            label={finalProduct.video.label}
            className="tf-window"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection label="Background">
        <h2 className="cs-heading">{literature.title}</h2>
        <p className="cs-subheading">{literature.intro}</p>
        <Findings items={literature.findings} />
        <Prose text={[literature.others]} />
      </CaseStudySection>

      <CaseStudySection label="User Research">
        <h2 className="cs-heading">{research.title}</h2>
        <Prose text={research.paragraphs} />
        <p className="cs-subheading">{research.questionsIntro}</p>
        <ol className="cs-prose-list">
          {research.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
        <p className="cs-subheading">{research.mapIntro}</p>
        <div className="cs-map-split cs-map-split--wide">
          <CaseStudyFigure
            label={research.label}
            zoomHint={research.zoomHint}
            src={images.affinityZoom}
            alt={research.alt}
            zoomable
            zoomSrc={research.zoom}
            className="cs-figure--board"
          />
          <div className="cs-map-split-text cs-map-split-text--cards">
            <p className="cs-subheading">{research.themesLabel}</p>
            <div className="cs-card-grid">
              {research.themes.map((theme) => (
                <div key={theme.title} className="cs-card cs-card--neutral cs-card--titled">
                  <div>
                    <h3>{theme.title}</h3>
                    <p>{theme.body}</p>
                    <p className="tf-finding-led tf-theme-led">→ {theme.led}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CaseStudySection>

      <CaseStudySection label="Ideation">
        <h2 className="cs-heading">{ideation.title}</h2>
        <Prose text={ideation.paragraphs} />
        <TitledCards items={ideation.people} columns={2} />
        <p className="cs-subheading">{ideation.pagesIntro}</p>
        <ol className="cs-prose-list tf-page-list">
          {ideation.pages.map((page) => (
            <li key={page.title}>
              <strong>{page.title}:</strong> {page.body}
            </li>
          ))}
        </ol>

        <div className="cs-showcase">
          <h3 className="cs-heading cs-heading--spaced">{ideation.conceptsLabel}</h3>
          <Prose text={[ideation.reviewers]} />
          <div className="cs-card-grid cs-card-grid--3">
            {ideation.concepts.map((item) => (
              <div key={item.title} className="tf-concept">
                <CaseStudyFigure
                  src={images[item.image]}
                  alt={item.alt}
                  zoomable
                  zoomSrc={item.zoom}
                  className="cs-figure--board"
                />
                <div className="cs-card cs-card--neutral cs-card--titled">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <Prose text={ideation.decision} />
        </div>
      </CaseStudySection>

      <CaseStudySection label="Iteration">
        <h2 className="cs-heading">{iteration.title}</h2>
        <p className="cs-subheading">{iteration.assumptionIntro}</p>
        <blockquote className="cs-task">{iteration.assumption}</blockquote>
        <Prose text={[iteration.assumptionOutro]} />
        <TitledCards items={iteration.changes} columns={3} />
        <div className="cs-showcase">
          <h3 className="cs-heading cs-heading--spaced">{iteration.mvp.label}</h3>
          <p className="cs-subheading">{iteration.mvp.intro}</p>
          <div className="cs-image-row">
            {iteration.mvp.images.map((item) => (
              <div key={item.video} className="cs-labeled-figure">
                <p className="cs-figure-label">{item.label}</p>
                <CaseStudyVideo src={item.video} label={item.alt} className="cs-figure--board" />
                <p className="tf-video-caption">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="cs-subheading">{iteration.considerationsIntro}</p>
        <ul className="cs-prose-list">
          {iteration.considerations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection label="How It Works">
        <h2 className="cs-heading">{howItWorks.title}</h2>
        <Prose text={howItWorks.paragraphs} />
        <Flow diagram={howItWorks.diagram} />
        {howItWorks.stages.map((stage) => (
          <div key={stage.label} className="cs-showcase">
            <h3 className="cs-heading cs-heading--spaced">{stage.label}</h3>
            <Prose text={stage.description} />
            <Pair items={stage.pair} />
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection label="What I Built">
        <h2 className="cs-heading">{built.title}</h2>
        <Prose text={built.paragraphs} />

        <div className="cs-showcase">
          <h3 className="cs-heading cs-heading--spaced">{built.review.label}</h3>
          <Prose text={built.review.description} />
          <Pair items={built.review.pair} />
        </div>

        <div className="cs-showcase">
          <h3 className="cs-heading cs-heading--spaced">{built.template.label}</h3>
          <div className="tf-template-row">
            <Prose text={built.template.description} />
            {built.template.images.map((item) => (
              <div key={item.image} className="cs-labeled-figure">
                <p className="cs-figure-label">{item.label}</p>
                <CaseStudyFigure
                  src={images[item.image]}
                  alt={item.alt}
                  className="cs-figure--board"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="cs-showcase">
          <h3 className="cs-heading cs-heading--spaced">{built.details.label}</h3>
          <Prose text={built.details.paragraphs} />
        </div>
      </CaseStudySection>

      <CaseStudySection label="Testing">
        <h2 className="cs-heading">{evaluation.title}</h2>
        <Prose text={evaluation.paragraphs} />

        <figure className="tf-outputs">
          <p className="cs-figure-label">{evaluation.outputs.label}</p>
          <div className="tf-outputs-row">
            {evaluation.outputs.groups.map((group) => (
              <div key={group.title} className="tf-outputs-group">
                <p className="tf-outputs-title">{group.title}</p>
                <div className="tf-phones">
                  {group.images.map((item) => (
                    <img key={item.image} src={images[item.image]} alt={item.alt} loading="lazy" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </figure>

        <Results results={evaluation.results} />
        <Voices voices={evaluation.voices} />
      </CaseStudySection>

      <CaseStudySection label="Final Thoughts">
        <h2 className="cs-heading">{reflection.title}</h2>
        <Prose text={reflection.paragraphs} />
        <a
          className="ps-link"
          href={reflection.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {reflection.link.label} ↗
        </a>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
