import { getCopy, socials, type Lang, type SocialIcon } from "@/geldi/lib/content";
import { cn } from "@/geldi/lib/cn";
import { focusRing } from "@/geldi/lib/ui";
import { InstagramIcon, SnapchatIcon, ThreadsIcon, TiktokIcon, YoutubeIcon } from "./BrandIcons";

const icons: Record<SocialIcon, React.ComponentType<{ className?: string }>> = {
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  snapchat: SnapchatIcon,
  threads: ThreadsIcon,
  tiktok: TiktokIcon,
};

export default function SocialLinks({ lang, className }: { lang: Lang; className?: string }) {
  const newTabHint = getCopy(lang).newTab;
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} ${s.handle}${newTabHint}`}
            title={`${s.label} ${s.handle}`}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper",
              focusRing,
            )}
          >
            <Icon className="size-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
