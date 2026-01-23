import Image from 'next/image';

interface DocImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export default function DocImage({ src, alt, width = 800, height = 600 }: DocImageProps) {
  return (
    <div className="my-6">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="rounded-lg shadow-md"
      />
    </div>
  );
}
