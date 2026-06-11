import { useState } from 'react'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
}

export default function SafeImage({ src, alt, className = '', width = 800, height = 600 }: SafeImageProps) {
  const [url, setUrl] = useState(src)

  return (
    <img
      src={url}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() =>
        setUrl(`https://picsum.photos/seed/${encodeURIComponent(alt)}/${width}/${height}`)
      }
    />
  )
}
