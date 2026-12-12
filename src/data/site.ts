export const siteConfig = {
  name: 'Linzii的地理小站',
  shortName: 'Linzii',
  title: 'Linzii的地理小站',
  description: 'Linzii 的地理笔记、遥感课件和论文阅读记录',
  author: '选择性失忆',
  email: '163517493+Entropicmaker@users.noreply.github.com',
  github: 'https://github.com/Entropicmaker',
  intro: '我学地理，这里放遥感课件和论文笔记'
} as const;

export const navigation = [
  { label: '首页', href: '/' },
  { label: '文章', href: '/posts/' },
  { label: '项目', href: '/projects/' },
  { label: '归档', href: '/archive/' },
  { label: '关于', href: '/about/' }
] as const;
