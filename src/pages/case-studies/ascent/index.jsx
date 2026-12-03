import { Fragment } from 'react';
import { CaseStudyFigure, CaseStudyLayout, CaseStudySection } from '../caseStudyComponents';
import { Prose } from '../wanda/Prose';
import { ascentCopy, ascentMeta, images } from './ascentContent';
import './ascent.css';

// Desktop app ↔ API ↔ database
function Architecture({ diagram }) {
  return (
    <figure className="asc-diagram" aria-label={diagram.label}>
      <p className="cs-figure-label">{diagram.label}</p>
      <div className="asc-diagram-row">
        {diagram.nodes.map((node, i) => (
          <Fragment key={node.title}>
            {i > 0 && <span className="asc-arrow" aria-hidden="true" />}
            <div className="cs-card cs-card--neutral asc-node">
              <h3>{node.title}</h3>
              <p>{node.body}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </figure>
  );
}

// Four tables and how they connect
function DataModel({ model }) {
  return (
    <figure className="asc-model" aria-label={model.label}>
      <p className="cs-figure-label">{model.label}</p>
      <div className="cs-card-grid cs-card-grid--4">
        {model.tables.map((table) => (
          <div key={table.title} className="cs-card cs-card--neutral asc-table">
            <h3>{table.title}</h3>
            <p className="asc-table-link">{table.link}</p>
            <ul>
              {table.fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  );
}

// The app's own look: palette, type and a schematic of its table
function InterfaceKit({ kit }) {
  return (
    <div className="asc-kit">
      <div className="asc-kit-block">
        <p className="cs-figure-label">Palette</p>
        <ul className="asc-swatches">
          {kit.palette.map((color) => (
            <li key={color.hex}>
              <span className="asc-swatch" style={{ background: color.hex }} />
              <span className="asc-swatch-name">{color.name}</span>
              <span className="asc-swatch-hex">{color.hex}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="asc-kit-block">
        <p className="cs-figure-label">Type · Helvetica Neue</p>
        <ul className="asc-type">
          {kit.type.map((style) => (
            <li key={style.sample}>
              <span className={style.className}>{style.sample}</span>
              <span className="asc-swatch-hex">{style.spec}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="asc-kit-block">
        <p className="cs-figure-label">Components</p>
        <div className="asc-window" aria-hidden="true">
          <div className="asc-window-actions">
            <span className="asc-btn asc-btn--primary">+ Add Employee</span>
            <span className="asc-btn asc-btn--primary">+ Add Computer</span>
            <span className="asc-btn asc-btn--ghost">Cancel</span>
            <span className="asc-btn asc-btn--danger">Delete Department</span>
          </div>
          <div className="asc-window-table">
            <div className="asc-row asc-row--head">
              {kit.columns.map((column) => (
                <span key={column}>{column}</span>
              ))}
            </div>
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className={`asc-row${row === 1 ? ' asc-row--alt' : ''}${row === 2 ? ' asc-row--selected' : ''}`}
              >
                {kit.columns.map((column) => (
                  <span key={column}>
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TitledCards({ items, columns }) {
  return (
    <div className={`cs-card-grid cs-card-grid--${columns}`}>
      {items.map((item) => (
        <div key={item.title} className="cs-card cs-card--neutral cs-card--titled">
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function AscentCaseStudy() {
  const { brief, research, decisions, build, interface: kit, iteration, flows, closing } = ascentCopy;

  return (
    <CaseStudyLayout
      ariaLabel={`${ascentMeta.title} case study`}
      cover={images.hero}
      heroTitle={ascentMeta.title}
      overviewName={ascentMeta.title}
      overviewType={ascentMeta.subtitle}
      overviewParagraphs={ascentMeta.overview}
      role={ascentMeta.role}
      team={ascentMeta.team}
      timeline={ascentMeta.timeline}
      skills={ascentMeta.skills}
    >
      <CaseStudySection label="Overview">
        <h2 className="cs-heading">{brief.title}</h2>
        <blockquote className="cs-task">{brief.statement}</blockquote>
        <Prose text={brief.paragraphs} />
      </CaseStudySection>

      <CaseStudySection label="Research">
        <h2 className="cs-heading">{research.title}</h2>
        <div className="cs-media-split cs-media-split--text">
          <CaseStudyFigure
            src={images.whiteboard}
            alt={research.alt}
            zoomable
            className="cs-figure--board"
          />
          <Prose text={research.paragraphs} />
        </div>
      </CaseStudySection>

      <CaseStudySection label="User Flows">
        <h2 className="cs-heading">{flows.title}</h2>
        <Prose text={flows.intro} />
        <ol className="cs-card-grid cs-card-grid--3 cs-flow">
          {flows.steps.map((step, i) => (
            <li key={step.title} className="cs-card cs-card--neutral cs-card--titled">
              <h3>
                <span className="cs-flow-index">{String(i + 1).padStart(2, '0')}</span>
                {step.title}
              </h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </CaseStudySection>

      <CaseStudySection label="Backend Decisions">
        <h2 className="cs-heading">{decisions.title}</h2>
        <Prose text={decisions.intro} />
        <DataModel model={decisions.model} />
        <TitledCards items={decisions.items} columns={2} />
      </CaseStudySection>

      <CaseStudySection label="How It Works">
        <h2 className="cs-heading">{build.title}</h2>
        <Prose text={build.paragraphs} />
        <Architecture diagram={build.diagram} />
        <Prose text={build.after} />
      </CaseStudySection>

      <CaseStudySection label="Interface">
        <h2 className="cs-heading">{kit.title}</h2>
        <Prose text={kit.paragraphs} />
        <InterfaceKit kit={kit} />
      </CaseStudySection>

      <CaseStudySection label="Iteration">
        <h2 className="cs-heading">{iteration.title}</h2>
        <Prose text={iteration.paragraphs} />
        <ul className="cs-prose-list">
          {iteration.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection label="Final Thoughts">
        <h2 className="cs-heading">{closing.title}</h2>
        <Prose text={closing.paragraphs} />
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
