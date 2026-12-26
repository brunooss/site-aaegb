import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LINKS } from '../contacts'
import { Dialog } from './Dialog'

export function Story() {
  const { t } = useTranslation()
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <section className="section story">
      <figure>
        <blockquote>{t('story.quote')}</blockquote>
        <figcaption>{t('story.author')}</figcaption>
      </figure>
      <button type="button" className="video-button" onClick={() => setIsVideoOpen(true)}>
        <img
          src={`https://i.ytimg.com/vi/${LINKS.videoId}/hqdefault.jpg`}
          width={480}
          height={360}
          alt=""
          loading="lazy"
        />
        <span>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M7 4v16l13-8z" fill="currentColor" />
          </svg>
          {t('story.watch')}
        </span>
      </button>

      {isVideoOpen && (
        <Dialog label={t('story.video_title')} onClose={() => setIsVideoOpen(false)} wide>
          <iframe
            className="video-frame"
            src={`https://www.youtube-nocookie.com/embed/${LINKS.videoId}?autoplay=1`}
            title={t('story.video_title')}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </Dialog>
      )}
    </section>
  )
}
