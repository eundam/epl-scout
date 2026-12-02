import { useState } from 'react'

interface Props {
  src: string | null // DB의 image_url 값 (없으면 null)
  alt: string
  className?: string
}

export default function PlayerImage({ src, alt, className = '' }: Props) {
  // 이미지 로딩에 실패했는지 기억한다.
  const [failed, setFailed] = useState(false)

  // 경로가 없거나 로딩에 실패하면 대체 아이콘을 보여준다.
  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-slate-700 text-5xl ${className}`}>
        ⚽
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  )
}