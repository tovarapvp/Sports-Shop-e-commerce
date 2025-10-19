"use client"

import { useState } from "react"

interface ProductImageProps {
  src: string | null | undefined
  alt: string
  className: string
}

export function ProductImage({ src, alt, className }: ProductImageProps) {
  const [imageUrl, setImageUrl] = useState(src || "/placeholder.svg")

  const handleImageError = () => {
    setImageUrl("/placeholder.svg")
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      onError={handleImageError}
      className={className}
    />
  )
}
