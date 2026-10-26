import Image, { type ImageProps } from "next/image";

const MOBILE_WIDTHS = [
  320, 480, 640, 768, 960, 1280, 1440, 1600, 1920, 2048,
] as const;
const SUPABASE_PUBLIC_IMAGE_PATH = "/storage/v1/object/public/";

type MobileOptimizedImageProps = Omit<ImageProps, "src"> & {
  src: string;
  mobileMaxWidth?: number;
  preloadMobile?: boolean;
};

function getSupabaseMobileSrcSet(src: string, maxWidth: number) {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }

  if (
    !url.hostname.endsWith(".supabase.co") ||
    !url.pathname.includes(SUPABASE_PUBLIC_IMAGE_PATH)
  ) {
    return null;
  }

  const renderPath = url.pathname.replace(
    SUPABASE_PUBLIC_IMAGE_PATH,
    "/storage/v1/render/image/public/",
  );

  return MOBILE_WIDTHS.filter((width) => width <= maxWidth)
    .map((width) => {
      const transformedUrl = new URL(url);
      transformedUrl.pathname = renderPath;
      transformedUrl.searchParams.set("width", String(width));
      transformedUrl.searchParams.set("quality", "80");
      transformedUrl.searchParams.set("resize", "contain");
      return `${transformedUrl.toString()} ${width}w`;
    })
    .join(", ");
}

export default function MobileOptimizedImage({
  src,
  mobileMaxWidth,
  preloadMobile = false,
  ...imageProps
}: MobileOptimizedImageProps) {
  const maxWidth =
    mobileMaxWidth ??
    (typeof imageProps.width === "number" ? imageProps.width : 960);
  const supabaseSrcSet = getSupabaseMobileSrcSet(src, maxWidth);
  let mobileSrcSet = supabaseSrcSet;

  if (!mobileSrcSet) {
    const sourcePath = decodeURIComponent(src.split("?")[0]);
    const extensionIndex = sourcePath.lastIndexOf(".");
    const directoryIndex = sourcePath.lastIndexOf("/");
    const directory = sourcePath.slice(0, directoryIndex);
    const fileName = sourcePath.slice(directoryIndex + 1, extensionIndex);
    mobileSrcSet = MOBILE_WIDTHS.filter((width) => width <= maxWidth)
      .map(
        (width) =>
          `${encodeURI(`${directory}/mobile/${fileName}-${width}.webp`)} ${width}w`,
      )
      .join(", ");
  }

  const isTransformedSupabaseImage = Boolean(supabaseSrcSet);

  return (
    <picture className="block">
      {preloadMobile && imageProps.priority && supabaseSrcSet ? (
        <link
          rel="preload"
          as="image"
          type="image/webp"
          imageSrcSet={mobileSrcSet}
          imageSizes={imageProps.sizes ?? "100vw"}
          media="(max-width: 1023px)"
          fetchPriority="high"
        />
      ) : null}
      <source
        media="(max-width: 1023px)"
        type="image/webp"
        srcSet={mobileSrcSet}
        sizes={imageProps.sizes ?? "100vw"}
      />
      <Image
        {...imageProps}
        src={src}
        priority={isTransformedSupabaseImage ? false : imageProps.priority}
        loading={
          isTransformedSupabaseImage && imageProps.priority
            ? "eager"
            : imageProps.loading
        }
        fetchPriority={
          isTransformedSupabaseImage && imageProps.priority
            ? "high"
            : imageProps.fetchPriority
        }
      />
    </picture>
  );
}
