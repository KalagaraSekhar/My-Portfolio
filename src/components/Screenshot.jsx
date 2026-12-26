export default function Screenshot({ image, sizes = '100vw', eager = false, className = '' }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-auto ${className}`}
    />
  );
}
