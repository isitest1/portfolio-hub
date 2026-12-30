import type { Project } from '../types';

/**
 * プロジェクトを追加する手順:
 *  1. public/projects/ に画像を置く（任意）
 *  2. この配列に 1 件追加する
 *  3. ja / en の説明を書く
 *  4. 実在する URL のみ設定する（不明なキーは書かない）
 *  5. 必要なら featured: true / hasDetailPage: true / intro（トップページの文章での紹介）
 * コンポーネント側の修正は不要。
 *
 * 出典: 各リポジトリの README / CLAUDE.md / 公開中のサポートサイトに加え、
 * App Store Connect API（isitest1のApp Store Connectアカウント）で実際のapp-store-state
 * を確認して作成（2026-08-26）。appStoreState: READY_FOR_SALE のものだけ appStoreUrl /
 * status: 'active' を設定しています。未公開のURLは記載していません。
 *
 * スクリーンショットは、実機で撮影された素材（App Store提出用アセットや公開中のサポートサイト）
 * または実際に稼働しているサイトのキャプチャのみを使用しています。素材が存在しないプロジェクトは
 * screenshots を設定していません（プレースホルダ表示のまま）。
 */
export const projects: Project[] = [
  {
    id: 'needsoon',
    name: { ja: 'NeedSoon（ないかも）', en: 'NeedSoon' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'Supabase', 'WidgetKit'],
    platforms: ['iPhone', 'iPad', 'Apple Watch'],
    hasDetailPage: true,
    description: {
      ja: '「あれ、もう無いかも」と思った瞬間に登録できる、切らす前に気づける買い物・在庫アプリ。',
      en: 'Add an item the instant you notice it might be running low — before you actually run out.',
    },
    longDescription: {
      ja: 'テキスト・音声入力・バーコード・写真OCRなど、思いついた手段でそのまま登録できます。ホーム画面ウィジェットやSiri、Apple Watchからも確認・追加でき、サインアップ不要のQRコードで家族と在庫リストを共有できます。同じ仕組みでAndroid版の開発も進めています。',
      en: 'Add items however is fastest in the moment — typed, spoken, scanned as a barcode, or read from a photo. Check the list from the home-screen widget, Siri, or Apple Watch, and share it with your household via a no-signup QR code. An Android version is also in development on the same backend.',
    },
    features: [
      { ja: 'テキスト・音声・バーコード・写真OCRで入力', en: 'Add by text, voice, barcode, or photo OCR' },
      { ja: 'ウィジェット・Siri・Apple Watchに対応', en: 'Widget, Siri, and Apple Watch support' },
      { ja: 'サインアップ不要のQRコードで家族と共有', en: 'No-signup QR code sharing with your household' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6792124859',
    supportUrl: 'https://needsoon.margheritaworks.com/',
    screenshots: ['/projects/needsoon-1.png'],
  },
  {
    id: 'workoutquest',
    name: { ja: 'WorkoutQuest', en: 'WorkoutQuest' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'SwiftData'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: '「やらなきゃ」ではなく「育てたい」で続けられる、ごほうび型のトレーニング習慣化アプリ。',
      en: 'A reward-based workout habit tracker — built to make you want to keep going, not feel guilty when you stop.',
    },
    longDescription: {
      ja: '曜日ごとのメニュー、連続記録、経験値に加えて、トレーニングに応じて育っていくマスコット「フタバ」がいます。休養日はきちんと守られる設計で、罪悪感ではなく達成感で習慣を積み重ねられます。',
      en: 'Weekly per-day menus, streaks, and XP are paired with a mascot that visibly grows as you train. Rest days are protected by design, so the habit builds on a sense of progress rather than guilt.',
    },
    features: [
      { ja: '曜日ごとのメニューと連続記録', en: 'Per-day menus and streak tracking' },
      { ja: 'トレーニングで育つマスコット', en: 'A mascot that grows as you train' },
      { ja: '休養日を守るしくみ', en: 'Built-in rest-day protection' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6790803132',
    supportUrl: 'https://workoutquest.margheritaworks.com/',
    screenshotsByLang: {
      ja: ['/projects/workoutquest-ja-1.png'],
      en: ['/projects/workoutquest-en-1.png'],
    },
  },
  {
    id: 'choka-log',
    name: { ja: '釣果ログ', en: 'Fleet Chart' },
    category: 'iOS',
    categoryLabel: { ja: 'iPhone・Android', en: 'iPhone · Android' },
    featured: true,
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'SwiftData', 'Kotlin', 'Jetpack Compose', 'Cloudflare Workers'],
    platforms: ['iPhone', 'Android'],
    hasDetailPage: true,
    description: {
      ja: '釣れた瞬間に1枚撮るだけ。魚種・場所・水深・潮・底質まで記録になる、船釣り・ボート釣りの釣果ログアプリ。衛星画像に船が繰り返し写った場所の「船団マップ」、船宿の釣果をもとにした釣況、AI の振り返り・作戦も使えます。iPhone と Android に対応しています。',
      en: "Maps where boats gather off the US Atlantic, Gulf, and Pacific coasts, from satellite images, not shared pins. See Go or No-go, day by day, on your own wind and seas limits. Log a catch with one photo: species, estimated depth, tide, and water temp fill in for you. For iPhone and Android.",
    },
    longDescription: {
      ja: '船の上で撮った1枚が、魚種・水深・潮・海面水温のそろった釣果の記録になります。航跡も釣行ごとに残るので、どこを通ってどこで釣れたかを地図で見返せます。その地図には等深線・底質・沈船が表示され、過去の衛星画像に船が繰り返し写っていた場所も「船団マップ」として重なります。出かける前には海域ごとの釣況と、日と魚に合わせた作戦を確かめ、帰ってからは AI の振り返りで次に試すことを整理できます。アカウント登録は不要です。基本の機能は無料で、船団マップの正確な位置などは有料の「釣果ログ プラス」で使えます。',
      en: 'One photo on deck becomes a full catch record, with species, estimated depth, tide and water temperature. Your track is saved with each trip, so you can look back at where you went and where you caught fish. The same map shows depth contours, seafloor type, reefs and wrecks, plus Fleet Map: places where boats appeared repeatedly in past satellite images. Check Outlook and a Game Plan before you leave, then read an AI Review when you’re back. No account needed. The basics are free, and exact Fleet Map positions come with Fleet Chart Plus, an auto-renewing subscription. Not for navigation.',
    },
    features: [
      { ja: '写真1枚で、魚種・水深・潮・海面水温まで記録', en: 'Logs species, estimated depth, tide and water temp from one photo' },
      { ja: '等深線・底質・沈船を表示する海底の地図', en: 'A map with depth contours, seafloor type, reefs and wrecks' },
      { ja: '過去の衛星画像に船が繰り返し写った場所を示す「船団マップ」', en: 'Fleet Map: where boats appeared repeatedly in past satellite images' },
      { ja: '海域ごとの釣況と、日と魚を選んで立てる「作戦」', en: 'Outlook: Go or No-go for each day, on your own wind and seas limits' },
      { ja: 'AI の振り返りと、自分の記録の統計分析', en: 'Game Plans before a trip, AI Reviews and Statistics after it' },
      { ja: '海釣図V のバックアップと、GPX ファイルの取り込み', en: 'Imports waypoints and time-stamped tracks from GPX files' },
    ],
    intro: {
      heading: { ja: '釣果ログについて', en: 'About Fleet Chart' },
      body: {
        ja: [
          [
            '釣果ログは、船釣りやボート釣りをする人のための記録アプリです。釣れた魚を撮ると、写真から魚の種類を見分け、その場所の水深や潮、海面水温もいっしょに残します。手が離せない船の上で文字を打つ必要はなく、違っている所だけあとから直せます。出港のときに釣行を始めておけば、船が通った跡も残ります。画面の写真と機能の一覧は、',
            { text: '船釣り・ボート釣りのアプリ「釣果ログ」の公式サイト', href: 'https://chokalog.margheritaworks.com/' },
            'にあります。',
          ],
          [
            '地図には、日本の海の等深線と、砂や岩といった底質、沈船の位置が表示されます。広い海域から狙う場所へ拡大するにつれて等深線が細かくなり、海底の起伏をつかみやすくなります。小さな根の形までは表示されず、航海用の海図の代わりにもなりません。ほかのアプリや魚探に残っている記録も持ち込めます。手順は、',
            { text: '海釣図V の航跡とマークを釣果ログに移す方法', href: 'https://chokalog.margheritaworks.com/kaichozu/' },
            'と、',
            { text: '魚探などの GPX ファイルを取り込む方法', href: 'https://chokalog.margheritaworks.com/gpx/' },
            'で説明しています。',
          ],
          [
            '船団マップは、過去の衛星画像を調べて、船が繰り返し写っていた場所を地図に示す機能です。分かるのは画像が撮られたときに船がいた場所で、出かける日に船がいることや、魚が釣れることを示すものではありません。無料ではおおよその位置まで、正確な位置と形、月ごとの船の多さは、有料の「釣果ログ プラス」で表示します。',
          ],
          [
            '出かける前には「釣況」で、船宿が公開している釣果を海域ごとにまとめたものと、風や波の見込みを確かめられます。日と魚を選ぶと、本命の時間・水深・仕掛けを示す「作戦」が出ます。帰ってからは、AI が釣行の振り返りの文章を作ります。釣況に対応している海域では、その日の船宿の釣果とも並べて見られます。無料で AI を使える回数には限りがあります。出船の判断は、船宿とご自身でお願いします。',
          ],
          [
            '記録がたまると、潮や時間帯、水深ごとの釣れ方を、自分の釣果から比べられるようになります。数字の意味や、何件くらいで傾向が出るかは、',
            { text: '釣果ログの分析の見方', href: 'https://chokalog.margheritaworks.com/analysis/' },
            'にまとめました。料金、機種変更、電波の届かない場所での使い方は、',
            { text: '釣果ログのよくある質問', href: 'https://chokalog.margheritaworks.com/faq/' },
            'をご覧ください。',
          ],
        ],
        en: [
          [
            'Fleet Chart is a fishing log for people who fish from boats. Take a picture of your catch and the app suggests the species, then adds the estimated depth, tide and water temperature. You can correct anything that looks off. Start a trip as you leave the dock and your track is saved along with the day’s catches. For screenshots and the full feature list, visit the ',
            { text: 'Fleet Chart boat fishing app website', href: 'https://chokalog.margheritaworks.com/en/' },
            '.',
          ],
          [
            'The map is about what’s under the boat: depth contours, seafloor type, reefs, wrecks and obstructions along the U.S. coast. Contours get finer as you zoom in. It’s not for navigation. If you already keep waypoints on a fish finder or in another app that exports GPX, see ',
            { text: 'how to import GPX waypoints and tracks into Fleet Chart', href: 'https://chokalog.margheritaworks.com/en/gpx/' },
            '.',
          ],
          [
            'Fleet Map is made from past satellite images. It marks places where boats appeared again and again, and none of them were submitted by users. It shows where boats were when the images were taken, not where they’ll be on the day you go or what they caught. Approximate areas are free. Exact positions and monthly boat activity come with Fleet Chart Plus, an auto-renewing subscription.',
          ],
          [
            'Before a trip, Outlook compares each day’s forecast with the wind and seas limits you set and shows Go or No-go, along with tides and any NWS marine alerts in effect. The decision to go out is always yours. Pick a day and a fish, and a Game Plan shows the prime window, with depth range, rig and bait where available. Back home, an AI Review looks at the day next to your past trips. The number of free AI uses is limited. Pricing, backups and what gets sent to the AI are covered in the ',
            { text: 'Fleet Chart FAQ', href: 'https://chokalog.margheritaworks.com/en/faq/' },
            '.',
          ],
        ],
      },
    },
    appStoreUrl: 'https://apps.apple.com/us/app/id6808027589',
    appStoreUrlByLang: { ja: 'https://apps.apple.com/jp/app/id6808027589' },
    googlePlayUrlByLang: {
      ja: 'https://play.google.com/store/apps/details?id=com.margheritaworks.chokalog',
      en: 'https://play.google.com/store/apps/details?id=com.margheritaworks.chokalog&hl=en',
    },
    supportUrl: 'https://chokalog.margheritaworks.com/',
    supportUrlByLang: { en: 'https://chokalog.margheritaworks.com/en/' },
    supportLabel: { ja: '釣果ログ（船釣り・ボート釣りのアプリ）', en: 'Fleet Chart (boat fishing app)' },
    screenshotsByLang: {
      ja: ['/projects/choka-log-1.png'],
      en: ['/projects/choka-log-en-1.webp'],
    },
  },
  {
    id: 'ensemble-stage',
    name: { ja: '吹奏楽セッティング：配置図・座席表', en: 'EnsembleStage' },
    category: 'iOS',
    featured: true,
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'SwiftData'],
    platforms: ['iPhone', 'iPad'],
    hasDetailPage: true,
    description: {
      ja: '吹奏楽やアンサンブルの立ち位置を自動で組み、PDFやPNGで書き出せるiPad向けのステージ配置アプリ。',
      en: 'Auto-arranges a wind ensemble’s stage layout from your roster, and exports it as a PDF or PNG.',
    },
    longDescription: {
      ja: '名簿を登録すると立ち位置を自動で配置し、ドラッグで細かく調整できます。アカウント登録や通信は不要で、完成した配置図はその場で書き出せます。',
      en: 'Register your roster and it lays out the stage automatically, with drag-to-adjust for fine control. No account or network needed — export the finished chart right away.',
    },
    features: [
      { ja: '名簿から立ち位置を自動配置', en: 'Auto-arranges stage positions from your roster' },
      { ja: 'ドラッグで微調整', en: 'Fine-tune positions by dragging' },
      { ja: 'PDF / PNGで書き出し', en: 'Export as PDF or PNG' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6793795823',
    supportUrl: 'https://ensemble-stage.margheritaworks.com/',
    screenshots: ['/projects/ensemblestage-1.png'],
  },
  {
    id: 'lifelog',
    name: { ja: 'ライフログ', en: 'Lifelog' },
    category: 'iOS',
    featured: true,
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'Speech', 'WidgetKit', 'Cloudflare Workers', 'Claude API', 'MCP'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: 'iPhoneをポケットに入れておくだけで、一日の会話を文字にして残すアプリ。あとからClaudeに聞けて、毎朝の日記や会話ごとの議事録も届きます。',
      en: 'Keep your iPhone in your pocket and it turns the day’s conversations into text. Ask Claude about them later, and get a diary and per-meeting notes every morning.',
    },
    longDescription: {
      ja: '声がしたときだけ、その3秒前から書き留め、文字起こしはすべてiPhoneの中で行います。音声は文字にしたら残さず、会社や寝ている時間など残したくない場所と時間は自動でオフにできます。AI連携（月額500円・14日間無料）を使うと、文字にした記録だけを暗号化して保存し、毎朝、日記・まとめ・議事録（日時・場所・参加者・決まったこと・TODO）を作ります。リモートMCPサーバーとしてClaudeにつなげば、「先週A社と何を決めた？」といった質問に、元の文字起こしをもとに答えてくれます。録音・文字起こし・検索までは無料で、ログインも要りません。',
      en: 'It only writes things down when someone is speaking — starting three seconds before — and all transcription happens on the iPhone. Audio is deleted once it’s transcribed, and you can switch recording off automatically at places and times you’d rather not log, like work or while you sleep. With the AI add-on (¥500/month, 14-day free trial), only the text is sent, encrypted, and every morning you get a diary, a summary and meeting notes — date, place, attendees, decisions and to-dos. Connect it to Claude as a remote MCP server and ask things like “What did we agree with Company A last week?” — answers are grounded in the original transcript. Recording, transcription and search are free, with no sign-in.',
    },
    features: [
      { ja: '声がしたときだけ、3秒前から書き留める', en: 'Captures speech only, starting three seconds before it begins' },
      { ja: '文字起こしはiPhoneの中で。音声は残さない', en: 'On-device transcription; audio is never kept' },
      { ja: '毎朝、日記・まとめ・議事録が届く（AI連携）', en: 'A diary, summary and meeting notes every morning (AI add-on)' },
      { ja: 'MCPでClaudeにつないで、記録に質問できる', en: 'Connect to Claude via MCP and ask about your day' },
      { ja: '場所と時間で自動オフ', en: 'Auto-off by place and time' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6824204565',
    supportUrl: 'https://lifelog.margheritaworks.com/',
    screenshots: ['/projects/lifelog-1.png'],
  },
  {
    id: 'furusato-cospa',
    name: { ja: 'ふるさとコスパ', en: 'Furusato Cospa' },
    category: 'Web',
    status: 'active',
    technologies: ['TypeScript', 'Cloudflare Workers', 'Supabase'],
    platforms: ['Web', 'Chrome'],
    hasDetailPage: true,
    description: {
      ja: '楽天ふるさと納税の返礼品を単価・還元率で比較し、コスパの良い寄付先をひと目で見つけるツール。',
      en: 'Compares Rakuten hometown-tax gifts by unit price and reward rate, so the best-value donation stands out at a glance.',
    },
    longDescription: {
      ja: '似たような返礼品が並んでいても、量や還元率はまちまちです。このツールはそれらを揃えて比較できるようにし、Webアプリと Chrome 拡張機能の両方から使えます。',
      en: 'Similar-looking gifts often differ a lot in quantity and reward rate. This tool normalizes them for a fair comparison, available both as a web app and as a Chrome extension.',
    },
    features: [
      { ja: '単価・還元率で自動比較', en: 'Automatic comparison by unit price and reward rate' },
      { ja: 'Webアプリと Chrome 拡張機能で利用可能', en: 'Available as both a web app and a Chrome extension' },
    ],
    websiteUrl: 'https://furusato-cospa.kouhei1.workers.dev/',
    chromeWebStoreUrl: 'https://chromewebstore.google.com/detail/mopedkejokejahoekdkfgccgiaicipld',
    screenshots: ['/projects/furusato-cospa-1.png'],
  },
  {
    id: 'textsnap',
    name: { ja: 'TextSnap', en: 'TextSnap' },
    category: 'Tool',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'Vision'],
    platforms: ['Mac'],
    hasDetailPage: true,
    description: {
      ja: '画面上の好きな範囲を選ぶだけで、オンデバイスOCRでテキストを読み取れる軽量なmacOSメニューバーアプリ。',
      en: 'A lightweight macOS menu-bar app: select any region of the screen and read its text with on-device OCR.',
    },
    longDescription: {
      ja: 'ショートカットで範囲を選択すると、AppleのVisionフレームワークがその場でテキストを認識し、コピー&ペーストできる状態にします。通信や解析は一切行わず、署名・公証済みのDMGとしてGitHub Releasesから配布しています。',
      en: 'Trigger the shortcut, drag a selection, and Apple’s Vision framework reads the text on the spot — ready to paste. No network calls, no analytics; distributed as a signed, notarized DMG via GitHub Releases.',
    },
    features: [
      { ja: 'オンデバイスOCR（通信なし）', en: 'On-device OCR — no network calls' },
      { ja: 'ショートカットで画面の好きな範囲を選択', en: 'Shortcut-driven selection of any screen region' },
      { ja: '署名・公証済みDMGで配布', en: 'Distributed as a signed, notarized DMG' },
    ],
    websiteUrl: 'https://textsnap.margheritaworks.com/',
    githubUrl: 'https://github.com/isitest1/TextSnap',
    screenshots: ['/projects/textsnap-1.png'],
  },
  {
    id: 'unit-price-scanner',
    name: { ja: 'UnitPriceScanner', en: 'UnitPriceScanner' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'Vision', 'AVFoundation'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: '値札を撮影するだけで、税込・税抜や量り売りの重さも加味して単価を計算し、その場で比べられるスキャナ。',
      en: 'Photograph a price tag and it works out the per-unit price on the spot — tax and even estimated weight included.',
    },
    longDescription: {
      ja: 'オンデバイスのVisionフレームワークで価格と数量を読み取り、100gあたり・1kgあたりの単価に換算します。魚は長さ、野菜は個数から重さを推定する機能や、総務省の小売価格統計を参照する機能もあります。',
      en: 'On-device Vision OCR reads the price and quantity, then converts them to a per-100g or per-kg unit price. It can even estimate weight for fish (by length) or produce (by count), and cross-references government retail-price statistics.',
    },
    features: [
      { ja: '税込・税抜どちらにも対応', en: 'Handles both tax-inclusive and tax-exclusive prices' },
      { ja: '魚・野菜の重さ推定', en: 'Weight estimation for fish and produce' },
      { ja: '直近30件の履歴を端末内に保存', en: 'Keeps the last 30 scans on-device' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6789856620',
    supportUrl: 'https://unit-price-scanner.margheritaworks.com/',
    screenshots: ['/projects/unit-price-scanner-1.png'],
  },
  {
    id: 'netagicho',
    name: { ja: 'ネタ帳', en: 'Netagicho' },
    category: 'iOS',
    featured: true,
    status: 'active',
    technologies: ['Swift', 'SwiftUI'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: '思いついた話のネタやアイデアを、開いてすぐ一行で書き留められるメモアプリ。',
      en: 'Jot down a fleeting idea or topic in one line the moment it occurs to you.',
    },
    longDescription: {
      ja: '分類を必須にせず、開いたその場で書き留められます。あとから「話した」「取っておく」で振り返れる、芸人のネタ帳のような使い方を想定しています。',
      en: 'No mandatory categorizing — just open the app and write. Mark entries “talked about” or “keep for later” and revisit them like a comedian’s joke notebook.',
    },
    features: [
      { ja: '開いてすぐ一行で記録', en: 'One-line capture the moment you open it' },
      { ja: '「話した」「取っておく」で振り返り', en: '"Talked about" / "keep for later" review states' },
      { ja: 'ランダム表示・検索に対応', en: 'Random shuffle and search' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6797323735',
    supportUrl: 'https://netagicho.margheritaworks.com/',
    screenshots: ['/projects/netagicho-1.png'],
  },
  {
    id: 'photoslim',
    name: { ja: 'スッキリGB', en: 'FotoSlim' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: '似た写真や大きな動画をスワイプで整理し、写真ライブラリの空き容量を取り戻すアプリ。',
      en: 'Swipe through your photo library to clear out near-duplicates and bulky videos, and reclaim storage space.',
    },
    longDescription: {
      ja: 'カメラロールを1枚ずつスワイプで見ていき、似た写真やサイズの大きい動画をその場で仕分けられます。',
      en: 'Swipe through your camera roll one photo at a time, sorting out near-duplicates and oversized videos as you go.',
    },
    appStoreUrl: 'https://apps.apple.com/jp/app/id6802024030',
    supportUrl: 'https://photoslim.margheritaworks.com/',
    icon: '/projects/photoslim-icon.png',
    screenshots: ['/projects/photoslim-1.png'],
  },
  {
    id: 'namecue',
    name: { ja: 'NameCue', en: 'NameCue' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI'],
    platforms: ['iPhone'],
    hasDetailPage: true,
    description: {
      ja: '会食や会議で人の名前をそっと確認できる、席順ベースの名前思い出しアプリ。',
      en: 'Recall names discreetly at a dinner or meeting by placing people on a seat map first.',
    },
    longDescription: {
      ja: '会う前に席順や座席表として人を配置しておくと、必要なときだけそっと名前を確認できます。データは端末内のみで完結し、Face IDでロックすることもできます。',
      en: 'Place people on a seat map before you meet them, then glance at a name only when you need it. Everything stays on-device, with an optional Face ID lock.',
    },
    features: [
      { ja: '席順・座席表から名前を確認', en: 'Recall names from a seat map' },
      { ja: 'データは端末内のみ、通信なし', en: 'On-device only, no network calls' },
      { ja: 'Face IDでロック可能', en: 'Optional Face ID lock' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6791782983',
    supportUrl: 'https://namecue.margheritaworks.com/support.html',
    screenshots: ['/projects/namecue-1.png'],
  },
  {
    id: 'rig-sketch',
    name: { ja: 'RigSketch', en: 'RigSketch' },
    category: 'iOS',
    status: 'coming-soon',
    technologies: ['Swift', 'SwiftUI'],
    platforms: ['iPhone', 'iPad'],
    description: {
      ja: '竿・リール・ライン・ウキ・オモリなどのパーツを組み合わせて、釣りの仕掛け図を作れるアプリ。',
      en: 'Build a fishing rig diagram by picking and connecting parts — rod, reel, line, float, sinker, and more.',
    },
    // 実機/App Store提出用のスクリーンショット素材が見つかっていません
  },
  {
    id: 'tube-player-for-safari',
    name: { ja: 'Tube Player for Safari', en: 'Tube Player for Safari' },
    category: 'Tool',
    status: 'coming-soon',
    technologies: ['Swift', 'JavaScript'],
    platforms: ['iPhone', 'iPad', 'Mac'],
    description: {
      ja: 'SafariのYouTube再生をネイティブのHTML5プレーヤーに置き換える機能拡張。AirPlayやPinP、通信・解析なしに対応。',
      en: 'A Safari Web Extension that swaps YouTube’s player for native HTML5 — AirPlay and Picture-in-Picture, zero network calls.',
    },
    supportUrl: 'https://anyspeed.margheritaworks.com/',
    screenshots: ['/projects/tube-player-1.png'],
  },
  {
    id: 'simpletube',
    name: { ja: 'SimpleTube', en: 'SimpleTube' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'JavaScript', 'Safari Extension'],
    platforms: ['iPhone', 'iPad'],
    hasDetailPage: true,
    description: {
      ja: 'Safariで見る動画を、どのサイトでも決めておいた速度で再生できるようにする機能拡張。',
      en: 'A Safari extension that plays videos on any site at the speed you choose.',
    },
    longDescription: {
      ja: '速度を一度決めておけば、どの動画サイトを開いてもその速度で再生が始まります。サイトごとに倍速の設定を探したり、倍速ボタンがないサイトで困ったりすることがなくなります。自動で早送りできる広告は何もしなくても早送りし、自動で飛ばせない広告は15秒・30秒のスキップボタンで飛ばせます。講義やドラマ、アニメ、配信のアーカイブなど、長い動画ほど時間を節約できます。',
      en: 'Set your preferred speed once, and every video site you open starts playing at that speed — no more hunting for a speed menu on each site, or finding out there isn’t one. Ads that can be fast-forwarded are sped through automatically, and 15- and 30-second skip buttons handle the ones that can’t. The longer the video — lectures, dramas, anime, stream archives — the more time you get back.',
    },
    features: [
      { ja: 'どのサイトの動画も、決めておいた速度で再生', en: 'Plays videos on any website at your chosen speed' },
      { ja: '自動で早送りできる広告は、何もしなくても早送り', en: 'Fast-forwards ads automatically whenever it can' },
      { ja: '自動で飛ばせない広告は、15秒・30秒のスキップボタンで手動で飛ばせる', en: '15- and 30-second skip buttons for ads that can’t be skipped automatically' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6802875855',
    supportUrl: 'https://anyspeed.margheritaworks.com/',
    screenshots: ['/projects/simpletube-ja-1.png'],
  },
  {
    id: 'copy-all-text',
    name: { ja: '全文コピー', en: 'Copy All: Text' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'JavaScript', 'Safari Extension'],
    platforms: ['iPhone', 'iPad'],
    hasDetailPage: true,
    description: {
      ja: 'iPhoneのSafariには、Webページの「すべて選択」がありません。このSafari拡張機能がその操作を追加します。ボタン1回でページのテキストをまとめてコピー。',
      en: 'Safari on iPhone has no Select All for web pages. This Safari extension adds it — one tap copies the whole page. Free, no ads, no network access.',
    },
    longDescription: {
      ja: '共有シートから開くだけで、ページ全体・本文だけ・タップで選んだ範囲など、必要な形でテキストを取り出せます。Markdown形式やAIに貼り付けやすい形式でのコピーにも対応。通信は一切行わず、データも収集しません。',
      en: 'Open it from the share sheet and pull out exactly the text you need — the whole page, just the article, or a tapped selection. Also copies as Markdown or in an AI-friendly format. No network access, no data collection.',
    },
    features: [
      { ja: 'ボタン1回でページ全体をコピー', en: 'Copy the whole page in one tap' },
      { ja: '広告やメニューを除いた本文だけコピー', en: 'Copy just the article, stripped of ads and menus' },
      { ja: 'タップで選んだ範囲だけコピー', en: 'Tap to select and copy just that region' },
      { ja: 'Markdown・AI用・クリーンコピーにも対応', en: 'Also copies as Markdown, for AI, or as clean text' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6805767687',
    supportUrl: 'https://copy-all-text.margheritaworks.com/',
    screenshotsByLang: {
      ja: ['/projects/copy-all-text-ja-1.png'],
      en: ['/projects/copy-all-text-en-1.png'],
    },
  },
  {
    id: 'prime-speed-controller',
    name: { ja: 'アマプラ倍速', en: 'Prime Speed Controller' },
    category: 'iOS',
    status: 'active',
    technologies: ['Swift', 'JavaScript', 'Safari Extension'],
    platforms: ['iPhone', 'iPad'],
    hasDetailPage: true,
    description: {
      ja: 'SafariのPrime VideoにA-Bリピート・倍速再生・送り戻しを追加する、語学学習にも使える無料の拡張機能。',
      en: 'A free Safari extension that adds A-B repeat, variable speed, and skip controls to Prime Video — handy for language study too.',
    },
    longDescription: {
      ja: '開始点と終了点をタップするだけで、好きなシーンを繰り返し再生できるA-Bリピート。0.5倍から5倍まで15段階、0.05倍単位でも調整できる倍速再生。5秒・10秒・15秒・30秒から選べる送り戻し。倍速視聴で節約した時間はパネルに自動表示されます。設定は端末内に保存され、外部サーバーへの通信は一切行いません。Amazon・Prime Videoとは無関係の非公式拡張機能です。',
      en: 'Tap a start and end point to loop any scene with A-B repeat. Adjust playback from 0.5x to 5x across 15 presets, with fine-tuning down to 0.05x. Skip forward or back by 5, 10, 15, or 30 seconds. A panel tracks how much time you’ve saved by watching faster. Settings stay on-device, and nothing is sent to an external server. An independent, unofficial extension — not affiliated with Amazon or Prime Video.',
    },
    features: [
      { ja: 'A-Bリピートでシーンを繰り返し再生', en: 'Loop any scene with A-B repeat' },
      { ja: '0.5〜5倍・15段階の速度調整（0.05倍刻み）', en: '0.5x–5x playback speed in 15 presets, fine-tuned to 0.05x' },
      { ja: '5秒・10秒・15秒・30秒の送り戻し', en: 'Skip forward or back by 5, 10, 15, or 30 seconds' },
      { ja: '外部サーバーへの通信なし', en: 'No data sent to an external server' },
    ],
    appStoreUrl: 'https://apps.apple.com/jp/app/id6805684433',
    supportUrl: 'https://isitest1.github.io/prime-speed-support/',
    // 実機/App Store提出用のスクリーンショット素材が見つかっていません
  },
  {
    id: 'imatsure',
    name: { ja: '今釣れ（いまつれ）', en: 'Imatsure' },
    category: 'Web',
    featured: true,
    status: 'active',
    platforms: ['Web'],
    description: {
      ja: '相模湾と東京湾の船宿が毎日出す釣果を集めて、魚種ごとに「上向き」「下向き」がひと目でわかる Web サイト。',
      en: 'Pulls together the daily catch reports from charter boats on Sagami Bay and Tokyo Bay, so you can see at a glance which fish are on the rise and which are tapering off.',
    },
    websiteUrl: 'https://imatsure.com/',
    screenshots: ['/projects/imatsure-1.png'],
  },
  {
    id: 'umaredoshi',
    name: { ja: '生まれ年ガチャ', en: 'Born in three eras' },
    category: 'Web',
    featured: true,
    status: 'active',
    platforms: ['Web'],
    hasDetailPage: true,
    description: {
      ja: '同じ「私」が、江戸から平成までの3つの時代に同時に生まれたら。進学も結婚も寿命も、日本の実際の統計で決まるブラウザの人生ゲーム。',
      en: 'One person, born three times — into three different eras between Edo and Heisei. A browser life sim where schooling, marriage and lifespan all follow Japan’s real statistics.',
    },
    longDescription: {
      ja: '性格も才能も家の暮らし向きも同じ。違うのは、生まれた年と生まれた県だけ。ガチャで決まった3つの時代の「私」に、あなたの決断が同時に当てはまります。けれど、それが叶うかどうかを決めるのは時代です。人口動態統計・生命表・学校基本調査・賃金や年金の資料など政府の統計をもとに、一生を最後まで見届けます。登録不要・無料で遊べます。',
      en: 'Same personality, same talents, same family circumstances — only the birth year and prefecture differ. A gacha picks three eras, and every choice you make applies to all three versions of you at once. Whether it works out is up to the era. Lives play out on government data — vital statistics, life tables, school surveys, wage and pension records — from birth to the very end. Free, no sign-up.',
    },
    features: [
      { ja: 'ガチャで3人の生まれ年・県・性別・家の暮らし向きが決まる', en: 'A gacha decides each life’s birth year, prefecture, sex and household circumstances' },
      { ja: '進学・上京・結婚・働き方・年金など21の決断を3人に同時に当てはめる', en: '21 life decisions — school, moving to the city, marriage, work, pensions — applied to all three at once' },
      { ja: '時代ごとの暮らしの場面と、その人の「心の声」が毎年出てくる', en: 'Everyday scenes from each era, plus what that person was thinking, year by year' },
      { ja: '最後に享年・生涯年収・年金・叶わなかった望みを3人で見比べる', en: 'A final side-by-side of age at death, lifetime earnings, pension and unfulfilled wishes' },
    ],
    websiteUrl: 'https://umaredoshi.margheritaworks.com/',
    screenshots: ['/projects/umaredoshi-1.png'],
  },
  {
    id: 'xcode-sentinel',
    name: { ja: 'XcodeSentinel', en: 'XcodeSentinel' },
    category: 'Tool',
    status: 'active',
    technologies: ['Swift', 'SwiftUI', 'AppKit', 'Accessibility API'],
    platforms: ['Mac'],
    hasDetailPage: true,
    description: {
      ja: '外出中や就寝中にXcode内のClaudeが利用量制限で止まったままにならないよう、決めた時刻に自動で再開させるmacOSのメニューバーアプリ。',
      en: 'A macOS menu-bar app that resumes your Xcode-integrated Claude session at a time you set — so it isn’t still stalled on a usage limit while you’re away or asleep.',
    },
    longDescription: {
      ja: '利用量制限そのものを回避するツールではありません。制限が解除されているはずの時刻に、あらかじめ設定した「続けて」のようなメッセージを自動送信して、既存のセッションを再開させるだけです。権限確認やClaudeからの質問には応答せず、状態が読み取れないときは何も送信しません。対象はXcodeに組み込まれたClaude連携のみで、VS Code拡張やターミナルのClaude Codeは対象外です（Apple・Anthropic公式の製品ではありません）。',
      en: 'It doesn’t get around usage limits — it just nudges an existing session back to life at the time the limit should have lifted, by sending a message like “continue” that you configure ahead of time. It won’t answer permission prompts or questions from Claude, and sends nothing when it can’t read the session’s state. Built specifically for Xcode’s built-in Claude integration, not the VS Code extension or terminal Claude Code, and it isn’t an official Apple or Anthropic product.',
    },
    features: [
      { ja: '指定した時刻に自動でメッセージを送信して再開', en: 'Auto-sends your message at the time you schedule' },
      { ja: '状態が読み取れないときは何も送信しない', en: 'Sends nothing when it can’t read the session state' },
      { ja: 'Webhookでスマートフォンへ通知', en: 'Webhook notifications to your phone' },
      { ja: '無料・オープンソース（MIT License）', en: 'Free and open source (MIT License)' },
    ],
    websiteUrl: 'https://xcode-sentinel.margheritaworks.com/',
    githubUrl: 'https://github.com/isitest1/XcodeSentinel',
    screenshotsByLang: {
      ja: ['/projects/xcode-sentinel-ja-1.png'],
      en: ['/projects/xcode-sentinel-en-1.png'],
    },
  },
  {
    id: 'web-monitor-rss',
    name: { ja: 'Web Monitor RSS', en: 'Web Monitor RSS' },
    category: 'Tool',
    status: 'active',
    technologies: ['TypeScript', 'Cloudflare Workers', 'GitHub Actions'],
    platforms: ['Web'],
    description: {
      ja: 'Webページの好きな部分をクリックで指定し、変化があったときだけプライベートなRSSで受け取れる監視ツール。',
      en: 'Point-and-click to select part of a webpage, then get a private RSS feed only when it changes.',
    },
    chromeWebStoreUrl: 'https://chromewebstore.google.com/detail/web-monitor-rss-visual-se/cmeiflbjigiaalobggjdhcaekdbcakah',
    supportUrl: 'https://webmonitorrss.margheritaworks.com/',
    githubUrl: 'https://github.com/isitest1/web-monitor-rss',
    // スクリーンショット素材が見つかっていません
  },
  {
    id: 'text-compare',
    name: { ja: 'Text Compare', en: 'Text Compare' },
    category: 'Tool',
    status: 'active',
    technologies: ['JavaScript'],
    platforms: ['Web'],
    description: {
      ja: '2つのテキストを並べて比較し、差分をハイライトするだけのシンプルなツール。',
      en: 'A no-frills side-by-side text-diff tool — paste two versions, see what changed.',
    },
    websiteUrl: 'https://isitest1.github.io/text-compare/',
    githubUrl: 'https://github.com/isitest1/text-compare',
    screenshots: ['/projects/text-compare-1.png'],
  },
  {
    id: 'portfolio-hub',
    name: { ja: 'Margherita Works', en: 'Margherita Works' },
    category: 'Website',
    status: 'active',
    technologies: ['React', 'TypeScript', 'Vite', 'GitHub Pages'],
    platforms: ['Web'],
    description: {
      ja: 'このサイト。プロダクトとサポートページへの入口をまとめています。',
      en: 'This site — the entry point to every product and its support page.',
    },
    githubUrl: 'https://github.com/isitest1/portfolio-hub',
    screenshots: ['/projects/portfolio-hub-1.png'],
  },
];

export const featuredProjects = () => projects.filter((p) => p.featured);

export const groupOrder = ['iOS', 'Web', 'Tools'] as const;
export type GroupKey = (typeof groupOrder)[number];

export const groupOf = (p: Project): GroupKey =>
  p.category === 'iOS' ? 'iOS' : p.category === 'Tool' ? 'Tools' : 'Web';
