import { CallToAction } from "@/components/CallToAction";
import { Mosaic, PhotoRows } from "@/components/Mosaic";
import { PageIntro } from "@/components/Section";
import { gallerySections, mosaic } from "@/data/gallery";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta("Gallery", "Photos that set the mood for Cho Hotel & Resort: the beach, pool, rooms, food and celebrations.", "/gallery/", "sunset");

export default function Gallery() {
  const rest = gallerySections.flatMap((s) => s.images).filter((n) => !mosaic.includes(n));
  return (
    <>
      <PageIntro title="A look around"><p>Stock photos chosen to set the mood. Cho is a concept, so these show other places.</p></PageIntro>
      <div className="page pb-16 md:pb-20"><Mosaic shown={mosaic} all={[...mosaic, ...rest]} /></div>
      <div className="page pb-10"><PhotoRows sections={gallerySections} /></div>
      <CallToAction />
    </>
  );
}
