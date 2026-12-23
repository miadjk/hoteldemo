import Image from "next/image";
import { images, imageSrc, type ImageName } from "@/data/images";

type Props = {
  name: ImageName;
  /** Sets the fixed ratio, for example "aspect-[4/3]". */
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Use when nearby text already says what the photo shows. */
  decorative?: boolean;
};

export function Photo({ name, className = "aspect-[4/3]", imgClassName = "", priority, decorative }: Props) {
  const img = images[name];
  return (
    <div className={`overflow-hidden bg-sand-soft ${className}`}>
      <Image
        src={imageSrc(name)}
        width={img.width}
        height={img.height}
        alt={decorative ? "" : img.alt}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={`size-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
