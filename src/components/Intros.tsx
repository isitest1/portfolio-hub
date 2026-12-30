import { projects } from '../data/projects';
import { useLang } from '../i18n/LanguageProvider';

/** intro を書いたプロジェクトを、普通の文章とリンクで紹介する */
export default function Intros() {
  const { lang } = useLang();
  return (
    <>
      {projects.map((p) =>
        p.intro ? (
          <section key={p.id} className="section section--intro" aria-labelledby={`intro-${p.id}`}>
            <h2 id={`intro-${p.id}`} className="intro__head">
              {p.intro.heading[lang]}
            </h2>
            <div className="intro__body">
              {p.intro.body[lang].map((paragraph, i) => (
                <p key={i}>
                  {paragraph.map((part, j) =>
                    typeof part === 'string' ? (
                      part
                    ) : (
                      <a key={j} href={part.href}>
                        {part.text}
                      </a>
                    )
                  )}
                </p>
              ))}
            </div>
          </section>
        ) : null
      )}
    </>
  );
}
