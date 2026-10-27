import Breadcrumbs from "./Breadcrumbs";
import styles from "./PageHero.module.css";

export default function PageHero({
  badge,
  badgeType = "",
  title,
  subtitle,
  breadcrumbItems,
  children,
}) {
  return (
    <section className={styles.pageHero}>
      <div className={styles.heroBackdrop} />
      <div className={styles.gridPattern} />

      <div className={`container ${styles.contentWrapper}`}>
        {breadcrumbItems && <Breadcrumbs items={breadcrumbItems} />}

        {badge && (
          <span className={`badge ${badgeType ? `badge-${badgeType}` : ""}`}>
            {badge}
          </span>
        )}

        <h1 className={styles.title}>{title}</h1>

        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

        {children}
      </div>
    </section>
  );
}
