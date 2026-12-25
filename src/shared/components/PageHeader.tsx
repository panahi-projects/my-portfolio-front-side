import type { IconType } from "react-icons";
import styles from "./PageHeader.module.css";

export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  badge: Badge,
}: {
  title: string;
  subtitle: string;
  icon: IconType;
  badge: IconType;
}) {
  return (
    <header className="flex min-h-36 items-center justify-between gap-3 py-6 @2xl:min-h-44">
      <div className="min-w-0">
        <h1 className="text-[clamp(1.75rem,9cqi,2.25rem)] font-bold tracking-tight wrap-anywhere @2xl:text-6xl">
          {title}
          <span aria-hidden className="text-[var(--color-accent)]">
            _
          </span>
        </h1>
        <p className="text-sidebar-fg mt-3 max-w-xl text-sm leading-relaxed text-balance @2xl:text-base">
          {subtitle}
        </p>
      </div>
      <div aria-hidden className={styles.art} dir="ltr">
        <div className={styles.tile}>
          <Icon />
          <span>
            <Badge />
          </span>
        </div>
      </div>
    </header>
  );
}
