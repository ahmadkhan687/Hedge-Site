import Image, { type ImageProps } from "next/image";

const MOBILE_WIDTHS = [
  320, 480, 640, 768, 960, 1280, 1440, 1600, 1920, 2048,
] as const;

type MobileOptimizedImageProps = Omit<ImageProps, "src"> & {
  src: string;
  mobileMaxWidth?: number;
};

export default function MobileOptimizedImage({
  src,
  mobileMaxWidth,
  ...imageProps
}: MobileOptimizedImageProps) {
  const sourcePath = decodeURIComponent(src.split("?")[0]);
  const extensionIndex = sourcePath.lastIndexOf(".");
  const directoryIndex = sourcePath.lastIndexOf("/");
  const directory = sourcePath.slice(0, directoryIndex);
  const fileName = sourcePath.slice(directoryIndex + 1, extensionIndex);
  const maxWidth =
    mobileMaxWidth ??
    (typeof imageProps.width === "number" ? imageProps.width : 960);
  const mobileSrcSet = MOBILE_WIDTHS.filter((width) => width <= maxWidth)
    .map(
      (width) =>
        `${encodeURI(`${directory}/mobile/${fileName}-${width}.webp`)} ${width}w`,
    )
    .join(", ");

  return (
    <picture className="block">
      <source
        media="(max-width: 1023px)"
        type="image/webp"
        srcSet={mobileSrcSet}
        sizes={imageProps.sizes ?? "100vw"}
      />
      <Image {...imageProps} src={src} />
    </picture>
  );
}
