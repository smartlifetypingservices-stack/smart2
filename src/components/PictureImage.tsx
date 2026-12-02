import React from 'react';

interface PictureImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

/**
 * Serves a matching .webp source alongside the original image fallback
 * without altering layout box behavior (uses display: contents on <picture>).
 */
export const PictureImage: React.FC<PictureImageProps> = ({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  ...imgProps
}) => {
  const isLocalRaster = src.startsWith('/images/') && /\.(jpe?g|png)$/i.test(src);
  const webpSrc = isLocalRaster ? src.replace(/\.(jpe?g|png)$/i, '.webp') : null;

  if (!webpSrc) {
    return <img src={src} alt={alt} loading={loading} decoding={decoding} {...imgProps} />;
  }

  return (
    <picture className="contents">
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} loading={loading} decoding={decoding} {...imgProps} />
    </picture>
  );
};
