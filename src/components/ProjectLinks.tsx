import { Link } from 'react-router-dom';
import type { Project } from '../types';
import { useLang } from '../i18n/LanguageProvider';

/** 存在するリンクだけを優先順位どおりに描画する */
export default function ProjectLinks({ project, primaryOnly = false }: { project: Project; primaryOnly?: boolean }) {
  const { t, path, lang } = useLang();
  const items: { label: string; href?: string; to?: string }[] = [];

  const appStoreUrl = project.appStoreUrlByLang?.[lang] ?? project.appStoreUrl;
  if (appStoreUrl) items.push({ label: t.links.appStore, href: appStoreUrl });
  if (project.googlePlayUrlByLang) items.push({ label: t.links.googlePlay, href: project.googlePlayUrlByLang[lang] });
  if (project.websiteUrl) items.push({ label: t.links.website, href: project.websiteUrl });
  if (project.chromeWebStoreUrl) items.push({ label: t.links.chromeWebStore, href: project.chromeWebStoreUrl });
  if (project.hasDetailPage) items.push({ label: t.links.detail, to: path('projects/' + project.id) });
  const supportLabel = project.supportLabel?.[lang] ?? t.links.support;
  const supportUrl = project.supportUrlByLang?.[lang] ?? project.supportUrl;
  if (supportUrl) items.push({ label: supportLabel, href: supportUrl });
  if (project.githubUrl) items.push({ label: t.links.github, href: project.githubUrl });
  if (project.documentationUrl) items.push({ label: t.links.docs, href: project.documentationUrl });

  if (items.length === 0) return null;

  // カード上（primaryOnly）は、主要リンク + Google Play + Chrome ウェブストア + サポート（あれば）を常に見せる
  let list = items;
  if (primaryOnly) {
    const findByLabel = (label: string) => items.find((i) => i.label === label);
    const primary = items.find((i) => i.label !== supportLabel) ?? items[0];
    const extras = [findByLabel(t.links.googlePlay), findByLabel(t.links.chromeWebStore), findByLabel(supportLabel)].filter(
      (i): i is { label: string; href?: string; to?: string } => !!i && i !== primary
    );
    list = [primary, ...extras];
  }

  return (
    <div className={primaryOnly ? 'links links--primary' : 'links'}>
      {list.map((i) =>
        i.to ? (
          <Link key={i.label} to={i.to} className="links__item">
            {i.label} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <a key={i.label} href={i.href} className="links__item" target="_blank" rel="noreferrer noopener">
            {i.label} <span aria-hidden="true">↗</span>
          </a>
        )
      )}
    </div>
  );
}
