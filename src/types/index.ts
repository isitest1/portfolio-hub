export type Lang = 'ja' | 'en';

export type LocalizedText = { ja: string; en: string };

export type Category = 'iOS' | 'Web' | 'Website' | 'Tool' | 'Other';

export type Status = 'active' | 'coming-soon' | 'archived';

/** 文の途中に普通のリンクを入れられる段落 */
export type RichText = (string | { text: string; href: string })[];

/** トップページに出す、プロジェクトの文章での紹介 */
export interface ProjectIntro {
  heading: LocalizedText;
  body: Record<Lang, RichText[]>;
}

export interface Project {
  id: string;
  /** 英語名が別途存在しない製品は、ja/en に同じ文字列を入れる（製品名を勝手に翻訳しない） */
  name: LocalizedText;
  category: Category;
  /** カードの上の小さい字を category と変えるときだけ書く */
  categoryLabel?: LocalizedText;
  description: LocalizedText;
  longDescription?: LocalizedText;
  /** 書いたプロジェクトだけ、トップページの「主なプロダクト」の下に文章で紹介する */
  intro?: ProjectIntro;
  features?: LocalizedText[];
  platforms?: string[];
  technologies?: string[];
  icon?: string;
  /** 言語を問わず同じ画像でよい場合はこちら */
  screenshots?: string[];
  /** ja/en で異なるスクリーンショットを使う場合はこちら（設定時は screenshots より優先） */
  screenshotsByLang?: { ja: string[]; en: string[] };
  /** 実在する URL のみ設定する。不明な場合はキー自体を書かない */
  appStoreUrl?: string;
  /** 言語ごとに App Store の国を変えるときだけ書く（無い言語は appStoreUrl を使う） */
  appStoreUrlByLang?: Partial<Record<Lang, string>>;
  /** Google Play の行き先（言語ごと） */
  googlePlayUrlByLang?: LocalizedText;
  chromeWebStoreUrl?: string;
  websiteUrl?: string;
  supportUrl?: string;
  /** 言語ごとにサポートサイトの行き先を変えるときだけ書く（無い言語は supportUrl を使う） */
  supportUrlByLang?: Partial<Record<Lang, string>>;
  /** サポートサイトのリンクの文字を変えるときだけ書く（無ければ「サポート」「Support」） */
  supportLabel?: LocalizedText;
  githubUrl?: string;
  documentationUrl?: string;
  featured?: boolean;
  status?: Status;
  hasDetailPage?: boolean;
}
