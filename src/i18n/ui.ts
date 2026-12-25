export type AppLocale = 'zh-CN' | 'en';

export type CategoryKey = 'text' | 'terminal' | 'git' | 'network' | 'cloud' | 'runtime';

export type UiCopy = {
	lang: string;
	htmlLang: string;
	ogLocale: string;
	defaultTitle: string;
	defaultDescription: string;
	defaultKeywords: string;
	navHome: string;
	navDocs: string;
	navAbout: string;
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
	footerAbout: string;
	footerPrivacy: string;
	structuredWebsiteDesc: string;
	homeBadge: string;
	homeTitle: string;
	homeDescription: string;
	homeKeywords: string;
	homeTitlePrefix: string;
	homeTitleAccent: string;
	homeTitleSuffix: string;
	homeLead: string;
	ctaBrowse: string;
	ctaStart: string;
	sectionIndex: string;
	sectionTools: string;
	sectionToolsLead: string;
	toolCount: string;
	readDoc: string;
	docTitleSuffix: string;
	breadcrumbHome: string;
	breadcrumbDocs: string;
	copyBtn: string;
	copiedBtn: string;
	categories: Record<CategoryKey, string>;
};

const zh: UiCopy = {
	lang: 'zh-CN',
	htmlLang: 'zh-CN',
	ogLocale: 'zh_CN',
	defaultTitle: 'OpenCLI Online',
	defaultDescription:
		'OpenCLI Online — 真实开源 CLI 工具目录与命令速查：安装步骤、常用命令表、实用示例与排错。',
	defaultKeywords:
		'OpenCLI,CLI,命令行工具,开源CLI,jq,ripgrep,fd,gh,curl,docker,kubectl,pnpm,uv,命令速查,opencli.online',
	navHome: '首页',
	navDocs: '工具目录',
	navAbout: '关于',
	langAria: '界面语言',
	langZh: '中文',
	langEn: 'English',
	logoAria: 'OpenCLI Online 首页',
	footerTagline:
		'真实开源 CLI 工具目录与命令速查：安装命令、常用命令表、实用示例与常见报错，静态托管、便于检索。',
	footerSite: '站点',
	footerPlatforms: '工具目录',
	footerCliDocs: '工具文档',
	footerTech: '技术',
	footerLegal: '内容基于各工具官方文档整理；命令行为以对应发行版为准。',
	footerAbout: '关于本站',
	footerPrivacy: '隐私政策',
	structuredWebsiteDesc:
		'开源 CLI 工具目录与命令速查：jq、yq、ripgrep、fd、bat、eza、fzf、tmux、zoxide、starship、gh、git、lazygit、curl、httpie、rsync、cloudflared、docker、kubectl、wrangler、pnpm、uv、mise、nvm 的安装、常用命令、示例与排错。',
	homeBadge: '开源 CLI 工具目录',
	homeTitle: 'OpenCLI Online — 开源 CLI 工具目录与命令速查',
	homeDescription:
		'OpenCLI Online 收录 24 个日常高频的真实开源命令行工具：安装步骤、常用命令速查表、实用示例与常见报错，全部命令可一键复制。',
	homeKeywords:
		'OpenCLI,CLI,命令行工具,开源CLI,jq,yq,ripgrep,fd,bat,eza,fzf,tmux,zoxide,starship,gh,git,lazygit,curl,httpie,rsync,cloudflared,docker,kubectl,wrangler,pnpm,uv,mise,nvm,命令速查,opencli.online',
	homeTitlePrefix: '真实开源 ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' 工具目录与命令速查',
	homeLead:
		'收录 24 个日常高频的开源命令行工具：jq、ripgrep、fd、fzf、gh、curl、docker、kubectl、pnpm、uv 等。每个工具独立一页，含安装命令、常用命令表、实用示例与常见报错，一键复制即可使用。',
	ctaBrowse: '浏览工具目录',
	ctaStart: '从 jq 速查开始',
	sectionIndex: '工具目录 //',
	sectionTools: '全部工具',
	sectionToolsLead: '按使用场景分组；每个工具独立页面，命令与示例均可一键复制。',
	toolCount: '个工具',
	readDoc: '查看速查',
	docTitleSuffix: '命令速查与安装',
	breadcrumbHome: '首页',
	breadcrumbDocs: '工具目录',
	copyBtn: '复制',
	copiedBtn: '已复制',
	categories: {
		text: '文本与数据',
		terminal: '终端效率',
		git: 'Git 与协作',
		network: '网络与传输',
		cloud: '容器与云',
		runtime: '运行时与包管理',
	},
};

const en: UiCopy = {
	lang: 'en',
	htmlLang: 'en',
	ogLocale: 'en_US',
	defaultTitle: 'OpenCLI Online',
	defaultDescription:
		'OpenCLI Online — a directory of real open-source CLI tools with quick command references: installation, common commands, examples, and troubleshooting.',
	defaultKeywords:
		'OpenCLI,CLI,command line,open source CLI,jq,ripgrep,fd,gh,curl,docker,kubectl,pnpm,uv,command reference,opencli.online',
	navHome: 'Home',
	navDocs: 'Tools',
	navAbout: 'About',
	langAria: 'Language',
	langZh: '中文',
	langEn: 'English',
	logoAria: 'OpenCLI Online home',
	footerTagline:
		'A directory of real open-source CLI tools with quick command references: install commands, cheat sheets, examples, and troubleshooting — static and searchable.',
	footerSite: 'Site',
	footerPlatforms: 'Tools',
	footerCliDocs: 'Tool docs',
	footerTech: 'Tech',
	footerLegal: 'Content compiled from each tool’s official documentation; behavior follows the released version.',
	footerAbout: 'About',
	footerPrivacy: 'Privacy Policy',
	structuredWebsiteDesc:
		'Open-source CLI tool directory and quick command reference: install, common commands, examples, and troubleshooting for jq, yq, ripgrep, fd, bat, eza, fzf, tmux, zoxide, starship, gh, git, lazygit, curl, httpie, rsync, cloudflared, docker, kubectl, wrangler, pnpm, uv, mise, and nvm.',
	homeBadge: 'OPEN-SOURCE CLI DIRECTORY',
	homeTitle: 'OpenCLI Online — Open-source CLI tools & command reference',
	homeDescription:
		'OpenCLI Online covers 24 everyday open-source command-line tools with install steps, command cheat sheets, practical examples, and common errors — every command copyable.',
	homeKeywords:
		'OpenCLI,CLI,command line,open source CLI,jq,yq,ripgrep,fd,bat,eza,fzf,tmux,zoxide,starship,gh,git,lazygit,curl,httpie,rsync,cloudflared,docker,kubectl,wrangler,pnpm,uv,mise,nvm,command reference,opencli.online',
	homeTitlePrefix: 'Real open-source ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' tools & command reference',
	homeLead:
		'24 everyday open-source command-line tools — jq, ripgrep, fd, fzf, gh, curl, docker, kubectl, pnpm, uv, and more. One page per tool with install steps, a command cheat sheet, practical examples, and common errors. Copy and run.',
	ctaBrowse: 'Browse tools',
	ctaStart: 'Start with jq',
	sectionIndex: 'TOOLS //',
	sectionTools: 'All tools',
	sectionToolsLead: 'Grouped by workflow; each tool has its own page with copyable commands and examples.',
	toolCount: 'tools',
	readDoc: 'Open cheat sheet',
	docTitleSuffix: 'command reference & install',
	breadcrumbHome: 'Home',
	breadcrumbDocs: 'Tools',
	copyBtn: 'Copy',
	copiedBtn: 'Copied',
	categories: {
		text: 'Text & Data',
		terminal: 'Terminal',
		git: 'Git & Collaboration',
		network: 'Network & Transfer',
		cloud: 'Containers & Cloud',
		runtime: 'Runtimes & Package Managers',
	},
};

export const ui: Record<AppLocale, UiCopy> = {
	'zh-CN': zh,
	en,
};

export function t(locale: string | undefined): UiCopy {
	return locale === 'en' ? en : zh;
}
