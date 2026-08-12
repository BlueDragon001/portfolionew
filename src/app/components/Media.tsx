import Image, { ImageProps } from "next/image";

type MediaProps = ImageProps & {
  videoProps?: React.VideoHTMLAttributes<HTMLVideoElement>;
};

const VIDEO_EXTENSIONS = [
  ".mp4",
  ".webm",
  ".ogg",
  ".mov",
  ".m4v",
];

function isVideo(src: ImageProps["src"]) {
  if (typeof src !== "string") return false;

  const path = src.split("?")[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => path.endsWith(ext));
}

export default function Media({
  src,
  alt,
  fill,
  width,
  height,
  style,
  className,
  videoProps,
  ...imageProps
}: MediaProps) {
  if (isVideo(src)) {
    return (
      <video
        src={src as string}
        className={className}
        style={{
          ...style,
          ...(fill
            ? {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }
            : {}),
        }}
        autoPlay
        muted
        loop
        playsInline
        {...videoProps}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      style={style}
      className={className}
      {...imageProps}
    />
  );
}