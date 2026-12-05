import { Fragment } from 'react';
import {
  CaseStudyFigure,
  CaseStudyLayout,
  CaseStudySection,
  CaseStudyVideo,
} from '../caseStudyComponents';
import { Prose } from '../wanda/Prose';
import '../ascent/ascent.css';
import './paper.css';
import { images, paperCopy, paperMeta } from './paperContent';

// Several screens side by side, each opens larger
function ImageRow({ items }) {
  return (
    <div className="cs-image-row">
      {items.map((item) => (
        <CaseStudyFigure
          key={item.image}
          src={images[item.image]}
          alt={item.alt}
          zoomable
          className="cs-figure--board"
        />
      ))}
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

// Small labeled tags, e.g. strategies or metrics
function Chips({ intro, items, mono = false }) {
  return (
    <div className="ps-chips-wrap">
      {intro && <p className="ps-chips-intro">{intro}</p>}
      <ul className={`ps-chips${mono ? ' ps-chips--mono' : ''}`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// Boxes joined by arrows, as many as the diagram needs
function Architecture({ diagram }) {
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
              <p>{node.body}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </figure>
  );
}

export default function PaperSearcherCaseStudy() {
  const { context, research, architecture, design, timeline, pipeline, system, built, closing } = paperCopy;

  return (
    <CaseStudyLayout
      ariaLabel={`${paperMeta.title} case study`}
      cover={images.mindMap}
      coverFull
      heroTitle={paperMeta.title}
      overviewName={paperMeta.title}
      overviewType={paperMeta.subtitle}
      overviewParagraphs={paperMeta.overview}
      role={paperMeta.role}
      team={paperMeta.team}
      timeline={paperMeta.timeline}
      skills={paperMeta.skills}
      link={paperMeta.link}
    >
      <CaseStudySection label="Context">
        <h2 className="cs-heading">{context.title}</h2>
        <blockquote className="cs-task">{context.statement}</blockquote>
        <Prose text={context.paragraphs} />
      </CaseStudySection>

      <CaseStudySection label="Research">
        <h2 className="cs-heading">{research.title}</h2>
        <Prose text={research.paragraphs} />
        <TitledCards items={research.competitors} columns={4} />
        <p className="cs-subheading">{research.ideationIntro}</p>
        <ul className="cs-prose-list">
          {research.ideation.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
        <Prose text={research.gap} />
      </CaseStudySection>

      <CaseStudySection label="Information Architecture">
        <h2 className="cs-heading">{architecture.title}</h2>
        <Prose text={architecture.paragraphs} />
        <CaseStudyFigure
          label={architecture.label}
          src={images.infoArch}
          alt={architecture.alt}
          zoomable
          zoomSrc={architecture.zoom}
          className="cs-figure--board"
        />
      </CaseStudySection>

      <CaseStudySection label="Design">
        <h2 className="cs-heading">{design.title}</h2>
        {design.sections.map((section) => (
          <div key={section.label} className="cs-showcase">
            <h3 className="cs-heading cs-heading--spaced">{section.label}</h3>
            <ImageRow items={section.images} />
            <Prose text={section.description} />
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection label="Timeline">
        <h2 className="cs-heading">{timeline.title}</h2>
        <Prose text={timeline.paragraphs} />
        <ol className="cs-card-grid cs-card-grid--4 cs-flow">
          {timeline.weeks.map((week, i) => (
            <li key={week.title} className="cs-card cs-card--neutral cs-card--titled">
              <h3>
                <span className="cs-flow-index">{String(i + 1).padStart(2, '0')}</span>
                {week.title}
              </h3>
              <p>{week.body}</p>
            </li>
          ))}
        </ol>
        <Prose text={timeline.changed} />
      </CaseStudySection>

      <CaseStudySection label="Data and RAG">
        <h2 className="cs-heading">{pipeline.title}</h2>

        <div className="ps-block">
          <h3 className="cs-heading cs-heading--spaced">{pipeline.sources.label}</h3>
          <Prose text={pipeline.sources.paragraphs} />
        </div>

        <div className="ps-block">
          <h3 className="cs-heading cs-heading--spaced">{pipeline.rag.label}</h3>
          <Prose text={pipeline.rag.paragraphs} />
          <Architecture diagram={pipeline.rag.diagram} />
          <Chips intro={pipeline.rag.strategiesIntro} items={pipeline.rag.strategies} />
        </div>

        <div className="ps-block">
          <h3 className="cs-heading cs-heading--spaced">{pipeline.evaluation.label}</h3>
          <Prose text={pipeline.evaluation.paragraphs} />
          <Chips items={pipeline.evaluation.metrics} mono />
        </div>
      </CaseStudySection>

      <CaseStudySection label="Architecture">
        <h2 className="cs-heading">{system.title}</h2>
        <Prose text={system.paragraphs} />
        <Architecture diagram={system.layers} />
        <TitledCards items={system.decisions} columns={2} />
      </CaseStudySection>

      <CaseStudySection label="What I Built">
        <div className="cs-labeled-figure">
          <p className="cs-figure-label">{built.video.title}</p>
          <CaseStudyVideo
            src={built.video.src}
            poster={built.video.poster}
            label={built.video.label}
            className="cs-figure--window"
          />
        </div>
        {[built.frontend, built.backend].map((group) => (
          <div key={group.label} className="ps-block">
            <h3 className="cs-heading cs-heading--spaced">{group.label}</h3>
            <TitledCards items={group.items} columns={3} />
          </div>
        ))}
      </CaseStudySection>

      <CaseStudySection label="Final Thoughts">
        <h2 className="cs-heading">{closing.title}</h2>
        <Prose text={closing.paragraphs} />
        <a
          className="ps-link"
          href={closing.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {closing.link.label} ↗
        </a>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
