import Link from 'next/link';
import { LAB_EDITORIAL_ITEMS } from '../../domain/lab-editorial';

export function LabNewsResearch() {
  const featuredItem = LAB_EDITORIAL_ITEMS.find((item) => item.featured);
  const recentItems = LAB_EDITORIAL_ITEMS.filter((item) => item.id !== featuredItem?.id).slice(0, 2);

  return (
    <section className="purpose__editorial" aria-labelledby="lab-editorial-title">
      <div className="purpose__editorial-header">
        <div className="purpose__editorial-heading">
          <span className="purpose__editorial-kicker">THE LAB JOURNAL <span aria-hidden="true">/</span> NEWS &amp; RESEARCH</span>
          <h3 id="lab-editorial-title">Ideas, evidence, and what’s new.</h3>
          <p>Read the latest papers and follow work as it leaves the lab.</p>
        </div>
        <Link className="purpose__editorial-archive" href="/research">
          Explore the journal <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="purpose__editorial-grid">
        {featuredItem ? (
          <article className="editorial-feature">
            <div className="editorial-feature__meta">
              <span className="editorial-type">{featuredItem.category}</span>
              {featuredItem.serial && <span>{featuredItem.serial}</span>}
              <time dateTime={featuredItem.dateTime}>{featuredItem.date}</time>
            </div>
            <h4>
              <Link href={featuredItem.href}>{featuredItem.title}</Link>
            </h4>
            <p className="editorial-feature__subtitle">{featuredItem.dek}</p>
            <p className="editorial-feature__abstract">{featuredItem.summary}</p>
            <div className="editorial-feature__footer">
              <span>{featuredItem.readingTime}</span>
              <Link href={featuredItem.href} aria-label={`Read ${featuredItem.title}`}>
                Read the paper <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ) : (
          <article className="editorial-feature editorial-feature--empty">
            <span className="editorial-type">RESEARCH LIBRARY</span>
            <h4>New work is on the way.</h4>
            <p>Visit the journal for the current working papers and research archive.</p>
            <Link href="/research">Open the research journal <span aria-hidden="true">→</span></Link>
          </article>
        )}

        <div className="purpose__editorial-recent" aria-label="Recent lab updates">
          <span className="purpose__editorial-recent-label">RECENT FROM THE LAB</span>

          {recentItems.map((item) => (
            <article className="editorial-brief" key={item.id}>
              <div className="editorial-brief__meta">
                <span>{item.category}{item.serial ? ` · ${item.serial}` : ''}</span>
                <time dateTime={item.dateTime}>{item.date}</time>
              </div>
              <h4>
                <Link href={item.href}>{item.title}</Link>
              </h4>
              <p>{item.dek}</p>
              <Link className="editorial-brief__link" href={item.href}>
                {item.category === 'PRODUCT UPDATE' ? 'View release notes' : 'Read the paper'}{' '}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <div className="purpose__editorial-bottom">
        <span>RESEARCH, RELEASES &amp; FIELD UPDATES</span>
        <Link href="/papers">Browse all working papers <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
