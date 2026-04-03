export type AppLocale = 'zh-CN' | 'en';

export type UiCopy = {
	lang: string;
	htmlLang: string;
	ogLocale: string;
	defaultTitle: string;
	defaultDescription: string;
	defaultKeywords: string;
	navHome: string;
	navDocs: string;
	langAria: string;
	langZh: string;
	langEn: string;
	logoAria: string;
	footerTagline: string;
	footerSite: string;
	footerPlatforms: string;
	footerCliDocs: string;
	footerTech: string;
	footerLegal: string;
	structuredWebsiteDesc: string;
	homeBadge: string;
	homeTitlePrefix: string;
	homeTitleAccent: string;
	homeTitleSuffix: string;
	homeLead: string;
	ctaBrowse: string;
	ctaStartEnterprise: string;
	sectionIndex: string;
	sectionPlatforms: string;
	sectionPlatformsLead: string;
	readDoc: string;
	breadcrumbHome: string;
	breadcrumbDocs: string;
	copyBtn: string;
	copiedBtn: string;
};

const zh: UiCopy = {
	lang: 'zh-CN',
	htmlLang: 'zh-CN',
	ogLocale: 'zh_CN',
	defaultTitle: 'OpenCLI Online',
	defaultDescription:
		'OpenCLI Online — 多平台 CLI 文档：安装、配置、命令说明与官方链接。',
	defaultKeywords:
		'OpenCLI,CLI,命令行,企业微信,wecom-cli,飞书,钉钉,Slack,文档,opencli.online',
	navHome: '首页',
	navDocs: '平台文档',
	langAria: '界面语言',
	langZh: '中文',
	langEn: 'English',
	logoAria: 'OpenCLI Online 首页',
	footerTagline:
		'多平台命令行工具文档：安装步骤、配置说明与全量命令参考，静态托管、便于检索。',
	footerSite: '站点',
	footerPlatforms: '平台文档',
	footerCliDocs: 'CLI 文档',
	footerTech: '技术',
	footerLegal: '文档仅供查阅；命令行为以各工具发行版为准。',
	structuredWebsiteDesc:
		'多平台命令行工具文档：企业通用、飞书、钉钉、企业微信（wecom-cli）、Slack 等安装与命令参考。',
	homeBadge: 'CLI 文档站',
	homeTitlePrefix: '多平台 ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' 文档与官方入口',
	homeLead:
		'覆盖企业通用场景与飞书、钉钉、企业微信、Slack 等协作平台。环境要求、安装命令、全量子命令与一键复制代码块，开箱即查。',
	ctaBrowse: '浏览平台文档',
	ctaStartEnterprise: '从企业 CLI 开始',
	sectionIndex: '文档索引 //',
	sectionPlatforms: '平台文档',
	sectionPlatformsLead:
		'每个平台独立 Markdown 源文件，构建时由 Astro Content Collections 生成静态页面，利于检索与部署。',
	readDoc: '阅读文档',
	breadcrumbHome: '首页',
	breadcrumbDocs: '文档',
	copyBtn: '复制',
	copiedBtn: '已复制',
};

const en: UiCopy = {
	lang: 'en',
	htmlLang: 'en',
	ogLocale: 'en_US',
	defaultTitle: 'OpenCLI Online',
	defaultDescription:
		'OpenCLI Online — multi-platform CLI docs: install, configure, commands, and official links.',
	defaultKeywords:
		'OpenCLI,CLI,command line,WeCom,wecom-cli,Feishu,DingTalk,Slack,documentation,opencli.online',
	navHome: 'Home',
	navDocs: 'Platform docs',
	langAria: 'Language',
	langZh: '中文',
	langEn: 'English',
	logoAria: 'OpenCLI Online home',
	footerTagline:
		'Multi-platform CLI documentation: install steps, configuration, and full command reference — static hosting, easy to search.',
	footerSite: 'Site',
	footerPlatforms: 'Platform docs',
	footerCliDocs: 'CLI docs',
	footerTech: 'Tech',
	footerLegal:
		'Docs are for reference only; actual CLI behavior depends on each tool’s release.',
	structuredWebsiteDesc:
		'Multi-platform CLI documentation: enterprise, Feishu, DingTalk, WeCom (wecom-cli), Slack — install and command reference.',
	homeBadge: 'CLI DOCS',
	homeTitlePrefix: 'Multi-platform ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' docs & official entry points',
	homeLead:
		'Enterprise, Feishu, DingTalk, WeCom, Slack, and more. Requirements, install commands, full subcommands, and copy-friendly code blocks.',
	ctaBrowse: 'Browse platform docs',
	ctaStartEnterprise: 'Start with Enterprise CLI',
	sectionIndex: 'INDEX //',
	sectionPlatforms: 'Platform documentation',
	sectionPlatformsLead:
		'Each platform has its own Markdown source; Astro Content Collections build static pages for search and deployment.',
	readDoc: 'Read docs',
	breadcrumbHome: 'Home',
	breadcrumbDocs: 'Docs',
	copyBtn: 'Copy',
	copiedBtn: 'Copied',
};

export const ui: Record<AppLocale, UiCopy> = {
	'zh-CN': zh,
	en,
};

export function t(locale: string | undefined): UiCopy {
	return locale === 'en' ? en : zh;
}
