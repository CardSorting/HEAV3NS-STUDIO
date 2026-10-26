import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type BoardBioSection, type BoardMember } from '../../domain/board';
import { BiographyContents } from './BiographyContents';
import { BiographyCopyButton, BiographyUtilities } from './BiographyActions';
import { MajoProfileNavigation } from './MajoProfileNavigation';

function BiographyParagraphs({ paragraphs }: { paragraphs: string[] }) {
  const content: ReactNode[] = [];
  for (let index = 0; index < paragraphs.length; index++) {
    const paragraph = paragraphs[index];
    const ordered = /^\d+\.\s/.test(paragraph);
    const bulleted = /^•\s/.test(paragraph);
    if (ordered || bulleted) {
      const items: string[] = [];
      const pattern = ordered ? /^\d+\.\s/ : /^•\s/;
      while (index < paragraphs.length && pattern.test(paragraphs[index])) {
        items.push(paragraphs[index].replace(pattern, ''));
        index++;
      }
      index--;
      const List = ordered ? 'ol' : 'ul';
      content.push(
        <List key={index} className="bio-prose-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>,
      );
    } else {
      content.push(<p key={index}>{paragraph}</p>);
    }
  }
  return content;
}

function BiographySection({ section, member }: { section: BoardBioSection; member: BoardMember }) {
  return (
    <section
      id={section.id}
      className="bio-section"
      aria-labelledby={`heading-${section.id}`}
      tabIndex={-1}
    >
      <h2 id={`heading-${section.id}`}>
        <a className="bio-heading-link" href={`#${section.id}`}>
          {section.title}
          <span aria-hidden="true">#</span>
        </a>
      </h2>
      {section.id === 'responsibilities' ? (
        <>
          <p>{section.lead}</p>
          <div className="bio-responsibilities">
            {member.detailedResponsibilities.map((responsibility) => (
              <div className="bio-responsibility" key={responsibility.title}>
                <h3>{responsibility.title}</h3>
                <p>{responsibility.summary}</p>
                <details className="bio-details">
                  <summary>Scope & deliverables</summary>
                  <div className="bio-details__body">
                    <p>{responsibility.scope}</p>
                    <ul>
                      {responsibility.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </>
      ) : (
        <BiographyParagraphs paragraphs={section.paragraphs} />
      )}
      {section.id === 'visual-identity' && member.slug === 'majo' && (
        <div className="bio-artwork-links">
          <Link href="/board/majo/gallery#majo-gallery-title" className="bio-text-button">
            Explore character artwork
          </Link>
        </div>
      )}
      {section.id === 'architecture' && member.slug === 'egg' && (
        <div className="bio-artwork-links">
          <Link href="/governance" className="bio-text-button">
            Explore Four-Part Architecture & Commission 001 ➔
          </Link>
        </div>
      )}
      {section.callout?.quoteSource && (
        <blockquote className="bio-quote">
          <p>{section.callout.text}</p>
          <cite>{section.callout.quoteSource}</cite>
        </blockquote>
      )}
    </section>
  );
}

/** The biography is a document. Only contents, clipboard actions, and artwork need client state. */
export function BoardMemberBiography({ member }: { member: BoardMember }) {
  const introduction = member.biographySections.find((section) => section.id === 'introduction');
  const contents = [
    ...member.biographySections.map(({ id, title }) => ({ id, title })),
    { id: 'profile-record', title: 'Sources & record' },
  ];

  return (
    <div className="bio-surface">
      <a className="bio-skip-link" href="#introduction">
        Skip to biography
      </a>
      <header className="bio-site-header">
        <Link href="/" className="bio-wordmark" aria-label="HEAV3NS home">
          HEAV<span>3</span>NS
        </Link>
        <Link href="/about" className="bio-header-link">
          About the lab
        </Link>
      </header>
      <main className="bio-page">
        <nav className="bio-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/board">Board of Directors</Link>
            </li>
            <li aria-current="page">{member.publicIdentity}</li>
          </ol>
        </nav>

        {member.slug === 'majo' ? (
          <MajoProfileNavigation current="biography" />
        ) : (
          <nav className="majo-profile-nav" aria-label={`${member.publicIdentity} profile navigation`}>
            <Link href={`/board/${member.slug}`} aria-current="page">
              Biography
            </Link>
            <Link href="/governance">
              Executive Commission 001
            </Link>
            <Link href="/board">
              Board Directory
            </Link>
          </nav>
        )}

        <section
          id="introduction"
          className="bio-profile bio-section"
          aria-labelledby="bio-profile-name"
          tabIndex={-1}
        >
          <div className="bio-profile__identity">
            <h1 id="bio-profile-name">{member.publicIdentity}</h1>
            <p className="bio-profile__full-name">{member.fullName}</p>
            <p className="bio-profile__summary">{member.tagline}</p>
            <dl className="bio-profile__facts">
              <div>
                <dt>Role</dt>
                <dd>{member.institutionalRole}</dd>
              </div>
              <div>
                <dt>Designation</dt>
                <dd>{member.designation}</dd>
              </div>
              <div>
                <dt>Representation</dt>
                <dd>{member.consularRepresentation}</dd>
              </div>
            </dl>
            <div className="bio-profile__actions">
              <Link href="/majo" className="bio-primary-link">
                Chat with {member.publicIdentity}
                <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </Link>
              <BiographyUtilities />
            </div>
          </div>
          <figure className="bio-profile__portrait">
            <Image
              src={member.avatarUrl}
              alt={member.avatarAlt}
              width={1024}
              height={1024}
              sizes="(max-width: 640px) 160px, (max-width: 900px) 240px, 320px"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption>Official portrait · Institutional regalia</figcaption>
          </figure>
        </section>

        <div className="bio-body">
          <BiographyContents sections={contents} />
          <article className="bio-article" aria-label={`${member.publicIdentity} biography`}>
            {introduction && (
              <details className="bio-details bio-context">
                <summary>Role & institutional context</summary>
                <div className="bio-details__body">
                  <BiographyParagraphs paragraphs={introduction.paragraphs} />
                </div>
              </details>
            )}
            {member.biographySections
              .filter((section) => section.id !== 'introduction')
              .map((section) => (
                <BiographySection key={section.id} section={section} member={member} />
              ))}

            <section
              id="profile-record"
              className="bio-section bio-record"
              aria-labelledby="heading-profile-record"
              tabIndex={-1}
            >
              <h2 id="heading-profile-record">Sources & record</h2>
              <p>
                This profile presents institutional representation. It does not imply statutory
                corporate directorship.
              </p>
              <nav className="bio-source-links" aria-label="Related institutional documents">
                {member.socialLinks
                  ?.filter((link) => link.href !== '/majo')
                  .map((link) => (
                    <Link key={link.href} href={link.href}>
                      {link.label}
                    </Link>
                  ))}
              </nav>
              <details className="bio-details bio-commission">
                <summary>Commission record & citation</summary>
                <div className="bio-details__body">
                  <dl className="bio-record__fields">
                    <div>
                      <dt>Commission</dt>
                      <dd>
                        <code>{member.commission.commissionId}</code>
                      </dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>{member.statusLabel}</dd>
                    </div>
                    <div>
                      <dt>Ratified</dt>
                      <dd>{member.commission.ratificationDate}</dd>
                    </div>
                    <div>
                      <dt>Commissioning authority</dt>
                      <dd>{member.commission.commissioningAuthority}</dd>
                    </div>
                    <div>
                      <dt>Assigned deputy</dt>
                      <dd>{member.commission.assignedDeputy}</dd>
                    </div>
                    <div>
                      <dt>Governing mandate</dt>
                      <dd>{member.commission.governingMandate}</dd>
                    </div>
                    <div>
                      <dt>Authority</dt>
                      <dd>{member.commission.revocabilityNotice}</dd>
                    </div>
                  </dl>
                  <div className="bio-record__copy">
                    <h3>SHA-256 fingerprint</h3>
                    <BiographyCopyButton
                      label="Copy fingerprint"
                      value={member.commission.provenanceHash}
                    />
                    <p>
                      <code>{member.commission.provenanceHash}</code>
                    </p>
                  </div>
                  <div className="bio-record__copy">
                    <h3>Archival citation</h3>
                    <BiographyCopyButton
                      label="Copy citation"
                      value={member.commission.archivalCitation}
                    />
                    <p>{member.commission.archivalCitation}</p>
                  </div>
                </div>
              </details>
            </section>
            <footer className="bio-footer">
              <Link href="/board">Back to Board of Directors</Link>
              <a href="#introduction">Back to top</a>
            </footer>
          </article>
        </div>
      </main>
    </div>
  );
}
