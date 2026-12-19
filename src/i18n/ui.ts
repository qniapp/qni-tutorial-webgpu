import type { Locale } from './routing'

export interface UiStrings {
  tocLabel: string
  tocOpen: string
  tocClose: string
  homeLabel: string
  githubLabel: string
  prevLabel: string
  nextLabel: string
  unportedBadge: string
  languageLabel: string
  upcomingHeading: string
  upcomingBody: string
  upcomingLinkText: string
}

export const uiStrings: Record<Locale, UiStrings> = {
  ja: {
    tocLabel: '目次',
    tocOpen: '目次を開く',
    tocClose: '目次を閉じる',
    homeLabel: 'Qni Tutorial ホーム',
    githubLabel: 'GitHub で Qni を見る',
    prevLabel: '前へ',
    nextLabel: '次へ',
    unportedBadge: '未移植',
    languageLabel: '言語を選択',
    upcomingHeading: '',
    upcomingBody: '',
    upcomingLinkText: '',
  },
  en: {
    tocLabel: 'Table of contents',
    tocOpen: 'Open table of contents',
    tocClose: 'Close table of contents',
    homeLabel: 'Qni Tutorial Home',
    githubLabel: 'View Qni on GitHub',
    prevLabel: 'Previous',
    nextLabel: 'Next',
    unportedBadge: 'Coming soon',
    languageLabel: 'Select language',
    upcomingHeading: 'More chapters coming soon',
    upcomingBody: 'Translations for the remaining chapters are in progress. Contributions are welcome on GitHub.',
    upcomingLinkText: 'Contribute on GitHub',
  },
  'zh-cn': {
    tocLabel: '目录',
    tocOpen: '打开目录',
    tocClose: '关闭目录',
    homeLabel: 'Qni Tutorial 首页',
    githubLabel: '在 GitHub 上查看 Qni',
    prevLabel: '上一页',
    nextLabel: '下一页',
    unportedBadge: '待翻译',
    languageLabel: '选择语言',
    upcomingHeading: '更多章节即将推出',
    upcomingBody: '其余章节正在翻译中，欢迎在 GitHub 上参与翻译贡献。',
    upcomingLinkText: '在 GitHub 上参与贡献',
  },
}
