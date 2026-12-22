import { site } from "@/lib/site";
import { SectionHead } from "./SectionHead";
import { VideoBox } from "./VideoBox";

export function Demo() {
  return (
    <section id="demo" className="alt">
      <div className="wrap center">
        <SectionHead eyebrow="Product tour" title="See GrowDesk in action" />
        <VideoBox id="demo-video" className="video" url={site.videos.demo} placeholder="Video coming soon" />
      </div>
    </section>
  );
}
