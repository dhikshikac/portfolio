import { Link } from 'react-router-dom';
import { projectHasCaseStudy } from '../data/projects';
import LazyVideo from './LazyVideo';
import ViewMoreHint from './ViewMoreHint';
import './ProjectCard.css';

function isVideoThumbnail(src) {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(src);
}

function isGithubUrl(url) {
  try {
    return /(^|\.)github\.com$/i.test(new URL(url).hostname);
  } catch {
    return false;
  }
}

/** Label shown in the cursor hint, describing where the card actually goes. */
function hintLabel(project, showCaseStudy) {
  if (showCaseStudy) return 'VIEW CASE STUDY';
  if (!project.externalUrl) return 'COMING SOON';
  if (project.externalLabel) return project.externalLabel;
  if (isGithubUrl(project.externalUrl)) return 'GITHUB';
  return 'VIEW PROJECT';
}

/** "Design", "Dev" or "Design + Dev", from the project's type tag. */
function disciplineLabel(tags) {
  const type = tags.find((tag) => /DESIGN|DEV/.test(tag)) || '';
  const parts = [];
  if (type.includes('DESIGN')) parts.push('Design');
  if (type.includes('DEV')) parts.push('Dev');
  return parts.join(' + ');
}

/** A browser window of the main screen, with an optional detail popped out on top. */
function WindowCover({ cover, title }) {
  if (cover.image) {
    return (
      <img
        src={cover.image}
        alt={`${title} cover`}
        className="project-card__cover-image"
        style={{ '--cover-shift': cover.shift || '0%' }}
        loading="lazy"
        decoding="async"
      />
    );
  }

  // Mobile apps: screens in iPhone frames, listed back to front
  if (cover.phones) {
    return cover.phones.map((phone) => (
      <div key={phone.src} className="project-card__phone" style={phone.style}>
        <div className="project-card__phone-screen">
          <span className="project-card__phone-island" aria-hidden="true" />
          <img src={phone.src} alt={`${title} screen`} loading="lazy" decoding="async" />
        </div>
      </div>
    ));
  }

  const { pop } = cover;
  return (
    <>
      <div className="project-card__window" style={cover.window}>
        <div className="project-card__window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <img
          src={cover.screen}
          alt={`${title} screen`}
          className="project-card__screen"
          loading="lazy"
          decoding="async"
        />
      </div>
      {pop && (
        <div
          className="project-card__pop"
          style={{ left: pop.left, right: pop.right, bottom: pop.bottom, width: pop.width }}
        >
          <img src={pop.src} alt="" loading="lazy" decoding="async" />
        </div>
      )}
    </>
  );
}

export default function ProjectCard({ project }) {
  const showCaseStudy = projectHasCaseStudy(project);
  const showExternalLink = Boolean(project.externalUrl);
  const isClickable = showCaseStudy || showExternalLink;
  const useVideo = isVideoThumbnail(project.thumbnail);

  const card = (
    <article className="project-card">
      <div className="project-card__cover">
        {project.cover ? (
          <WindowCover cover={project.cover} title={project.title} />
        ) : useVideo ? (
          <LazyVideo
            src={project.thumbnail}
            poster={project.poster}
            className="project-card__cover-media"
            aria-label={`${project.title} project preview`}
            playbackRate={project.thumbnailPlaybackRate ?? 1}
          />
        ) : (
          <img
            src={project.thumbnail}
            alt={`${project.title} project thumbnail`}
            className="project-card__cover-media"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="project-card__body">
        <p className="project-card__kicker">{project.tags[0]}</p>
        <div className="project-card__header">
          <h2 className="project-card__title">{project.title}</h2>
          <span className="project-card__pill">{disciplineLabel(project.tags)}</span>
        </div>
        <p className="project-card__description">{project.description}</p>
      </div>
    </article>
  );

  return (
    <ViewMoreHint
      label={hintLabel(project, showCaseStudy)}
      variant={isClickable ? 'default' : 'coming-soon'}
    >
      {showCaseStudy ? (
        <Link to={`/work/${project.slug}`} className="project-card__link">
          {card}
        </Link>
      ) : showExternalLink ? (
        <a
          href={project.externalUrl}
          className="project-card__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {card}
        </a>
      ) : (
        card
      )}
    </ViewMoreHint>
  );
}
