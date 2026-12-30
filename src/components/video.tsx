import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import { Video as VideoIcon, Film } from 'lucide-react'
import type { VideoProps } from '../types'
import { cn, sanitizeMediaUrl } from '../utils'

function getYouTubeId(url: string): string | null {
  if (!url) return null
  const regExp = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/
  const match = url.match(regExp)
  return match ? match[1] : null
}

function getVimeoId(url: string): string | null {
  if (!url) return null
  const regExp = /(?:vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/[^\/]*\/videos\/|album\/(?:\d+\/)?video\/|video\/|))(\d+)/
  const match = url.match(regExp)
  return match ? match[1] : null
}

const maxWidthClasses: Record<string, string> = {
  full: 'max-w-full',
  '6xl': 'max-w-6xl',
  '5xl': 'max-w-5xl',
  '4xl': 'max-w-4xl',
  '3xl': 'max-w-3xl',
  '2xl': 'max-w-2xl',
}

const paddingClasses: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
}

const roundedClasses: Record<string, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
}

const shadowClasses: Record<string, string> = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
}

const aspectRatioValues: Record<string, string> = {
  '16/9': '16 / 9',
  '4/3': '4 / 3',
  '1/1': '1 / 1',
  '9/16': '9 / 16',
  '21/9': '21 / 9',
}

function VideoRender({
  source = 'youtube',
  url = '',
  startTime = 0,
  autoPlay = false,
  mute = false,
  loop = false,
  controls = true,
  aspectRatio = '16/9',
  maxWidth = '4xl',
  rounded = 'md',
  shadow = 'none',
  paddingY = 'md',
}: VideoProps) {
  // Sanitize before rendering: blocks `javascript:` and other unsafe schemes.
  const cleanUrl = sanitizeMediaUrl(url)
  const numericStartTime = Math.max(0, Math.floor(Number(startTime) || 0))
  const isMuted = mute || autoPlay // Browsers enforce muting for autoplay

  // Auto-detect source if specified or by URL pattern
  const isYouTube = source === 'youtube' || (!source && Boolean(getYouTubeId(cleanUrl)))
  const isVimeo = source === 'vimeo' || (!source && Boolean(getVimeoId(cleanUrl)))
  const isHtml5 = source === 'html5'

  const youtubeId = isYouTube ? getYouTubeId(cleanUrl) : null
  const vimeoId = isVimeo ? getVimeoId(cleanUrl) : null

  const selectedAspect = aspectRatioValues[aspectRatio] || '16 / 9'

  // Build embed URLs
  let embedUrl = ''
  if (youtubeId) {
    const params = new URLSearchParams()
    if (autoPlay) params.set('autoplay', '1')
    if (isMuted) params.set('mute', '1')
    if (!controls) params.set('controls', '0')
    if (numericStartTime > 0) params.set('start', String(numericStartTime))
    if (loop) {
      params.set('loop', '1')
      params.set('playlist', youtubeId)
    }
    params.set('rel', '0')
    embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`
  } else if (vimeoId) {
    const params = new URLSearchParams()
    params.set('dnt', '1')
    if (autoPlay) params.set('autoplay', '1')
    if (isMuted) params.set('muted', '1')
    if (!controls) params.set('controls', '0')
    if (loop) params.set('loop', '1')
    const timeHash = numericStartTime > 0 ? `#t=${numericStartTime}s` : ''
    embedUrl = `https://player.vimeo.com/video/${vimeoId}?${params.toString()}${timeHash}`
  }

  // HTML5 media URL with start time hash
  const html5Url = cleanUrl && numericStartTime > 0 ? `${cleanUrl}#t=${numericStartTime}` : cleanUrl

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 sm:px-6',
        maxWidthClasses[maxWidth] || 'max-w-4xl',
        paddingClasses[paddingY] || 'py-8'
      )}
    >
      <div
        style={{ aspectRatio: selectedAspect }}
        className={cn(
          'relative w-full overflow-hidden bg-black/90 flex items-center justify-center transition-all',
          roundedClasses[rounded] || 'rounded-md',
          shadowClasses[shadow] || 'shadow-none'
        )}
      >
        {isYouTube && youtubeId ? (
          <iframe
            src={embedUrl}
            title="YouTube video player"
            className="w-full h-full border-0 absolute inset-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : isVimeo && vimeoId ? (
          <iframe
            src={embedUrl}
            title="Vimeo video player"
            className="w-full h-full border-0 absolute inset-0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : isHtml5 && cleanUrl ? (
          <video
            src={html5Url}
            autoPlay={autoPlay}
            muted={isMuted}
            loop={loop}
            controls={controls}
            playsInline
            className="w-full h-full object-cover absolute inset-0"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2.5 p-6 text-center text-muted-foreground select-none">
            <div className="size-12 rounded-full bg-white/10 flex items-center justify-center text-white/80">
              {source === 'html5' ? <Film className="size-6" /> : <VideoIcon className="size-6" />}
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white/90">
                {cleanUrl ? 'Invalid or unsupported video URL' : 'No video URL provided'}
              </p>
              <p className="text-xs text-white/60 max-w-sm">
                {source === 'youtube' && 'Enter a valid YouTube link (e.g. https://www.youtube.com/watch?v=... or youtu.be/...).'}
                {source === 'vimeo' && 'Enter a valid Vimeo video link (e.g. https://vimeo.com/123456789).'}
                {source === 'html5' && 'Enter a direct URL to a video file (.mp4, .webm, etc.).'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export const Video: ComponentConfig<VideoProps> = {
  label: 'Video',
  fields: {
    source: {
      type: 'select',
      label: 'Video Source',
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
        { label: 'Custom Video File (MP4/WebM)', value: 'html5' },
      ],
    },
    url: {
      type: 'text',
      label: 'Video URL',
    },
    startTime: {
      type: 'number',
      label: 'Start Time (in seconds)',
      min: 0,
    },
    aspectRatio: {
      type: 'select',
      label: 'Aspect Ratio',
      options: [
        { label: '16:9 (Standard Widescreen)', value: '16/9' },
        { label: '4:3 (Standard Video)', value: '4/3' },
        { label: '1:1 (Square)', value: '1/1' },
        { label: '9:16 (Vertical / Reels / TikTok)', value: '9/16' },
        { label: '21:9 (Ultrawide Cinematic)', value: '21/9' },
      ],
    },
    maxWidth: {
      type: 'select',
      label: 'Container Width',
      options: [
        { label: 'Full Width', value: 'full' },
        { label: 'Extra Large (6xl)', value: '6xl' },
        { label: 'Large (5xl)', value: '5xl' },
        { label: 'Medium (4xl)', value: '4xl' },
        { label: 'Compact (3xl)', value: '3xl' },
        { label: 'Small (2xl)', value: '2xl' },
      ],
    },
    rounded: {
      type: 'select',
      label: 'Corner Radius',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
        { label: '2XL', value: '2xl' },
      ],
    },
    shadow: {
      type: 'select',
      label: 'Drop Shadow',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Subtle', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Floating (XL)', value: 'xl' },
      ],
    },
    autoPlay: {
      type: 'radio',
      label: 'Autoplay',
      options: [
        { label: 'Disabled', value: false },
        { label: 'Enabled (Muted)', value: true },
      ],
    },
    mute: {
      type: 'radio',
      label: 'Mute Audio',
      options: [
        { label: 'Unmuted', value: false },
        { label: 'Muted', value: true },
      ],
    },
    loop: {
      type: 'radio',
      label: 'Loop Video',
      options: [
        { label: 'Disabled', value: false },
        { label: 'Enabled', value: true },
      ],
    },
    controls: {
      type: 'radio',
      label: 'Player Controls',
      options: [
        { label: 'Show Controls', value: true },
        { label: 'Hide Controls', value: false },
      ],
    },
    paddingY: {
      type: 'select',
      label: 'Vertical Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Standard', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.source}
        {fields.url}
        {fields.startTime}
      </FieldTab>
      <FieldTab label="Style">
        {fields.aspectRatio}
        {fields.rounded}
        {fields.shadow}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.autoPlay}
        {fields.mute}
        {fields.loop}
        {fields.controls}
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    startTime: 0,
    autoPlay: false,
    mute: false,
    loop: false,
    controls: true,
    aspectRatio: '16/9',
    maxWidth: '4xl',
    rounded: 'md',
    shadow: 'none',
    paddingY: 'md',
  },
  render: VideoRender,
}

