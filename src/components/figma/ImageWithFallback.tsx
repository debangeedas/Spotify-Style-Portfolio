import image_3f15402b78611bc9da3320475a7dcd243370e936 from 'figma:asset/3f15402b78611bc9da3320475a7dcd243370e936.png';
import image_a27f805c0c99c62ee328fd5b70d5514fdca20896 from 'figma:asset/a27f805c0c99c62ee328fd5b70d5514fdca20896.png';
import image_f41435efa5492ba122d44bfa179810f04828d5eb from 'figma:asset/f41435efa5492ba122d44bfa179810f04828d5eb.png';
import React, { useState } from 'react'

const ERROR_IMG_SRC =
  image_3f15402b78611bc9da3320475a7dcd243370e936

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, ...rest } = props

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
      </div>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  )
}
