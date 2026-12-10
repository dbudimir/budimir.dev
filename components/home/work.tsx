'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styled from 'styled-components';
import projects from '../../data/projects';
import { useToggleSet } from '../../lib/hooks/use-toggle-set';
import type { VideoSource } from '../../types';
import { ExternalLink } from '../shared/external-link';
import ProjectButton from '../shared/project-button';
import { TagList } from '../shared/tag-list';
import { TagRow } from '../shared/tag-row';
import SectionContainer from './section.styles';

/** Fixed height matches most project thumbs (242 in data); keeps every slot the same visual size. */
const THUMB_H = 242;

const ThumbSlot = styled.div`
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  height: ${THUMB_H}px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--color-border);
  border-radius: 10px;
  overflow: hidden;

  /* next/image wraps the img in a span; stretch it so the img can use height: 100% */
  & > span {
    display: flex !important;
    align-items: center;
    justify-content: center;
    height: 100% !important;
    width: auto !important;
    max-width: none !important;
  }

  img {
    display: block;
    width: auto !important;
    height: 100% !important;
    max-height: none !important;
    object-fit: contain;
  }

  video {
    max-height: 100%;
    border-radius: 10px;
  }
`;

const SoundButton = styled.button`
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.68);
  color: #ffffff;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background 120ms ease, transform 120ms ease;

  &:hover {
    background: rgba(0, 0, 0, 0.88);
  }

  &:active {
    transform: scale(0.95);
  }
`;

interface VideoMediaProps {
  video: VideoSource;
}

const VideoMedia = ({ video }: VideoMediaProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !muted;
    el.muted = nextMuted;
    if (!nextMuted && el.paused) {
      void el.play();
    }
    setMuted(nextMuted);
  };

  return (
    <>
      <video ref={videoRef} autoPlay loop muted={muted} playsInline preload="none">
        <source src={video.src} type="video/mp4" />
      </video>
      {video.hasAudio ? (
        <SoundButton
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          aria-pressed={!muted}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? (
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="m22 9-6 6M16 9l6 6" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </svg>
          )}
        </SoundButton>
      ) : null}
    </>
  );
};

const Work = () => {
  const [openProjects, toggleProject] = useToggleSet<number>();

  return (
    <SectionContainer>
      <div className="cover">
        <b>work samples</b>
      </div>
      <div className="content">
        {projects.map((project, i) => (
          <div key={project.title} className={`project ${openProjects.has(i) ? 'open' : ''}`}>
            <ProjectButton
              title={project.title}
              description={project.description[0]}
              onClick={() => toggleProject(i)}
              isExperience={false}
              isOpen={openProjects.has(i)}
            />

            <div className="project-content">
              <p className="description">
                {project.description.map(line => (
                  <span key={line}>{line} </span>
                ))}
              </p>

              <div className="image-row">
                {project.video ? (
                  <ThumbSlot>
                    <VideoMedia video={project.video} />
                  </ThumbSlot>
                ) : null}
                {project.images.map(image => (
                  <ThumbSlot key={image.alt}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      height={image.height}
                      width={image.width}
                      sizes="(max-width: 900px) 70vw, 480px"
                    />
                  </ThumbSlot>
                ))}
              </div>

              <TagList tags={project.tags} />

              <TagRow>
                {project.links.map(link => (
                  <ExternalLink key={link.url} className="link" href={link.url}>
                    {link.linkText}
                  </ExternalLink>
                ))}
              </TagRow>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
};

export default Work;
