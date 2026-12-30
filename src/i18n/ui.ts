export type AppLocale = 'zh-CN' | 'en';

export type CategoryKey =
	| 'text'
	| 'terminal'
	| 'git'
	| 'network'
	| 'cloud'
	| 'runtime'
	| 'collab'
	| 'browser';

/** 首页与文档上下篇共用的分类顺序 */
export const categoryOrder: CategoryKey[] = [
	'text',
	'terminal',
	'git',
	'network',
	'cloud',
	'runtime',
	'collab',
	'browser',
];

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
	ogImageAlt: string;
	breadcrumbAria: string;
	docMetaSuffix: string;
	lastUpdatedLabel: string;
	prevTool: string;
	nextTool: string;
	toolNavAria: string;
	faqKicker: string;
	faqTitle: string;
	faqLead: string;
	faq: { q: string; a: string }[];
	notFoundTitle: string;
	notFoundDesc: string;
	notFoundHeading: string;
	notFoundLead: string;
	backHome: string;
	backTools: string;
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
		'OpenCLI,CLI,命令行工具,开源CLI,jq,ripgrep,fd,gh,curl,docker,kubectl,pnpm,uv,opencli,lark-cli,dws,wecom-cli,weibo-cli,douyin-open-cli,tmeet,gwscli,jira-cli,m365,agent-browser,ego-lite,命令速查,opencli.online',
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
		'开源 CLI 工具目录与命令速查：jq、yq、ripgrep、fd、bat、eza、fzf、tmux、zoxide、starship、gh、git、lazygit、curl、httpie、rsync、cloudflared、docker、kubectl、wrangler、pnpm、uv、mise、nvm，以及 opencli、lark-cli（飞书）、dws（钉钉）、wecom-cli（企业微信）、weibo-cli（微博）、douyin-open-cli（抖音）、tmeet（腾讯会议）、gwscli（Google Workspace）、jira-cli（Jira）、m365（Microsoft 365）、agent-browser、ego-lite（浏览器自动化）的安装、常用命令、示例与排错。',
	homeBadge: '开源 CLI 工具目录',
	homeTitle: 'OpenCLI Online — 开源 CLI 工具目录与命令速查',
	homeDescription:
		'OpenCLI Online 收录 36 个日常高频的真实开源命令行与自动化工具：安装步骤、常用命令速查表、实用示例与常见报错，全部命令可一键复制。',
	homeKeywords:
		'OpenCLI,CLI,命令行工具,开源CLI,jq,yq,ripgrep,fd,bat,eza,fzf,tmux,zoxide,starship,gh,git,lazygit,curl,httpie,rsync,cloudflared,docker,kubectl,wrangler,pnpm,uv,mise,nvm,opencli,lark-cli,dws,wecom-cli,weibo-cli,douyin-open-cli,tmeet,gwscli,jira-cli,m365,agent-browser,ego-lite,飞书CLI,钉钉CLI,企业微信CLI,微博CLI,抖音CLI,腾讯会议CLI,Google Workspace CLI,Jira CLI,Microsoft 365 CLI,浏览器自动化,命令速查,opencli.online',
	homeTitlePrefix: '真实开源 ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' 工具目录与命令速查',
	homeLead:
		'收录 36 个日常高频的开源命令行与自动化工具：jq、ripgrep、fd、fzf、gh、curl、docker、kubectl、pnpm、uv，以及 opencli、飞书 lark-cli、钉钉 dws、企业微信 wecom-cli、微博 weibo-cli、抖音 douyin-open-cli、腾讯会议 tmeet、Google Workspace gwscli、Jira jira-cli、微软 365 m365 与浏览器自动化 agent-browser、ego-lite 等。每个工具独立一页，含安装命令、常用命令表、实用示例与常见报错，一键复制即可使用。',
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
	ogImageAlt: 'OpenCLI Online — 36 个真实开源 CLI 工具与命令速查',
	breadcrumbAria: '面包屑导航',
	docMetaSuffix: '含安装命令、常用命令速查表、实用示例与常见报错。',
	lastUpdatedLabel: '内容更新于',
	prevTool: '上一个工具',
	nextTool: '下一个工具',
	toolNavAria: '工具导航',
	faqKicker: '常见问题 //',
	faqTitle: '关于本站的常见问题',
	faqLead: '关于内容来源、准确性、费用与语言版本的简短回答。',
	faq: [
		{
			q: 'OpenCLI Online 是什么？',
			a: 'OpenCLI Online 是一个面向开发者的开源 CLI 工具目录与命令速查站，收录 36 个日常高频的命令行与自动化工具，包含文本处理、终端效率、Git、网络、云原生、运行时、办公协作，以及浏览器自动化（agent-browser、ego-lite）；办公协作类还包括 opencli、飞书、钉钉、企业微信、微博、抖音、腾讯会议、Google Workspace、Jira、Microsoft 365 等 CLI。每个工具独立一页，包含安装方式、常用命令速查表、可直接复制运行的示例和常见报错排查。',
		},
		{
			q: '这些命令可以直接复制运行吗？',
			a: '可以。文档中的命令都放在代码块内，页面提供一键复制按钮。命令以 macOS、Linux 与 Windows 的通用写法为主，执行前请确认本机已安装对应工具，部分命令需要按实际路径或参数调整。',
		},
		{
			q: '内容准确吗？多久更新一次？',
			a: '内容基于各工具的官方文档、官方仓库与命令行帮助整理，页头均提供官方仓库或文档链接。工具发布重要版本后会复查命令与参数；实际行为以你安装的发行版为准，发现错误欢迎通过 GitHub Issues 反馈。',
		},
		{
			q: '站点免费吗？如何维持运营？',
			a: '全部内容免费查阅，无需注册或登录。站点通过 Google AdSense 展示广告以覆盖域名与托管成本，并使用 Google Tag Manager 统计访问量，不收集账户信息，详见隐私政策页面。',
		},
		{
			q: '有英文版吗？',
			a: '有。英文是默认语言，位于站点根路径；每个中文页面都有对应的英文版本，中文页面位于 /zh/ 路径下。页面右上角可以切换语言，两种语言页面通过 hreflang 互相标注。',
		},
		{
			q: '如何推荐新的工具或反馈错误？',
			a: '在 GitHub 仓库 github.com/iautre/opencli.online 提交 Issue 或 Pull Request。新增工具需要按现有模板补充中文与英文两篇 Markdown 文档，写明官方链接、安装方式、常用命令、示例与常见报错。',
		},
	],
	notFoundTitle: '页面未找到 | OpenCLI Online',
	notFoundDesc: '你访问的页面不存在或已移动，可从工具目录重新进入。',
	notFoundHeading: '404 — 页面未找到',
	notFoundLead: '这个地址没有对应内容，可能链接有误或页面已调整。可以回到首页，或直接浏览 36 个开源 CLI 工具。',
	backHome: '返回首页',
	backTools: '浏览全部工具',
	categories: {
		text: '文本与数据',
		terminal: '终端效率',
		git: 'Git 与协作',
		network: '网络与传输',
		cloud: '容器与云',
		runtime: '运行时与包管理',
		collab: '办公协作与 AI Agent',
		browser: '浏览器自动化',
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
		'OpenCLI,CLI,command line,open source CLI,jq,ripgrep,fd,gh,curl,docker,kubectl,pnpm,uv,opencli,lark-cli,dws,wecom-cli,weibo-cli,douyin-open-cli,tmeet,gwscli,jira-cli,m365,agent-browser,ego-lite,command reference,opencli.online',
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
		'Open-source CLI tool directory and quick command reference: install, common commands, examples, and troubleshooting for jq, yq, ripgrep, fd, bat, eza, fzf, tmux, zoxide, starship, gh, git, lazygit, curl, httpie, rsync, cloudflared, docker, kubectl, wrangler, pnpm, uv, mise, nvm, plus opencli, lark-cli (Feishu/Lark), dws (DingTalk), wecom-cli (WeCom), weibo-cli (Weibo), douyin-open-cli (Douyin), tmeet (Tencent Meeting), gwscli (Google Workspace), jira-cli (Jira), m365 (Microsoft 365), and browser automation tools agent-browser and ego-lite.',
	homeBadge: 'OPEN-SOURCE CLI DIRECTORY',
	homeTitle: 'OpenCLI Online — Open-source CLI tools & command reference',
	homeDescription:
		'OpenCLI Online covers 36 open-source CLI and automation tools with install steps, command cheat sheets, examples, and common error fixes.',
	homeKeywords:
		'OpenCLI,CLI,command line,open source CLI,jq,yq,ripgrep,fd,bat,eza,fzf,tmux,zoxide,starship,gh,git,lazygit,curl,httpie,rsync,cloudflared,docker,kubectl,wrangler,pnpm,uv,mise,nvm,opencli,lark-cli,dws,wecom-cli,weibo-cli,douyin-open-cli,tmeet,gwscli,jira-cli,m365,agent-browser,ego-lite,Feishu CLI,DingTalk CLI,WeCom CLI,Weibo CLI,Douyin CLI,Tencent Meeting CLI,Google Workspace CLI,Jira CLI,Microsoft 365 CLI,browser automation,command reference,opencli.online',
	homeTitlePrefix: 'Real open-source ',
	homeTitleAccent: 'CLI',
	homeTitleSuffix: ' tools & command reference',
	homeLead:
		'36 everyday open-source command-line and automation tools — jq, ripgrep, fd, fzf, gh, curl, docker, kubectl, pnpm, uv, plus opencli, Feishu lark-cli, DingTalk dws, WeCom wecom-cli, Weibo weibo-cli, Douyin douyin-open-cli, Tencent Meeting tmeet, Google Workspace gwscli, Jira jira-cli, Microsoft 365 m365, and browser automation tools agent-browser and ego-lite. One page per tool with install steps, a command cheat sheet, practical examples, and common errors. Copy and run.',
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
	ogImageAlt: 'OpenCLI Online — 36 real open-source CLI tools and command references',
	breadcrumbAria: 'Breadcrumb',
	docMetaSuffix: 'Install, commands, examples, and fixes.',
	lastUpdatedLabel: 'Content updated',
	prevTool: 'Previous tool',
	nextTool: 'Next tool',
	toolNavAria: 'Tool navigation',
	faqKicker: 'FAQ //',
	faqTitle: 'Frequently asked questions',
	faqLead: 'Short answers about sources, accuracy, cost, and language versions.',
	faq: [
		{
			q: 'What is OpenCLI Online?',
			a: 'OpenCLI Online is a developer-focused directory of open-source CLI tools and quick command references. It covers 36 everyday command-line and automation tools — text and data, terminal, Git, network, cloud, runtimes, browser automation (agent-browser, ego-lite), plus workplace CLIs such as opencli, Lark/Feishu lark-cli, DingTalk dws, WeCom wecom-cli, Weibo weibo-cli, Douyin douyin-open-cli, Tencent Meeting tmeet, Google Workspace gwscli, Jira jira-cli, and Microsoft 365 m365. One page each, with install steps, a command cheat sheet, copyable examples, and common error fixes.',
		},
		{
			q: 'Can I copy and run the commands directly?',
			a: 'Yes. Commands live in code blocks with a one-click copy button. Most snippets use portable macOS, Linux, and Windows syntax; make sure the tool is installed first, and adjust paths or arguments where needed.',
		},
		{
			q: 'How accurate is the content?',
			a: 'Each page is compiled from the tool’s official documentation, repository, and --help output, with a link to the official source near the top. We revisit pages after major releases; behavior always follows the version you have installed. Corrections are welcome via GitHub Issues.',
		},
		{
			q: 'Is the site free? How is it funded?',
			a: 'All content is free to read with no sign-up or login. The site shows Google AdSense ads to cover domain and hosting costs and uses Google Tag Manager for traffic analytics. No account data is collected; see the Privacy Policy for details.',
		},
		{
			q: 'Is there a Chinese version?',
			a: 'Yes. English is the default at the site root, and every English page has a Chinese counterpart under /zh/. Use the language switch in the top-right corner; both versions cross-reference each other with hreflang tags.',
		},
		{
			q: 'How do I suggest a new tool or report an error?',
			a: 'Open an issue or pull request at github.com/iautre/opencli.online. New tools need matching Chinese and English Markdown pages following the existing template: official links, install commands, common commands, examples, and common errors.',
		},
	],
	notFoundTitle: 'Page not found | OpenCLI Online',
	notFoundDesc: 'The page you requested does not exist or has moved. Browse the tool directory instead.',
	notFoundHeading: '404 — Page not found',
	notFoundLead: 'There is no content at this address. Head back home or browse all 36 open-source CLI tools.',
	backHome: 'Back to home',
	backTools: 'Browse all tools',
	categories: {
		text: 'Text & Data',
		terminal: 'Terminal',
		git: 'Git & Collaboration',
		network: 'Network & Transfer',
		cloud: 'Containers & Cloud',
		runtime: 'Runtimes & Package Managers',
		collab: 'Workplace & AI Agents',
		browser: 'Browser Automation',
	},
};

export const ui: Record<AppLocale, UiCopy> = {
	'zh-CN': zh,
	en,
};

export function t(locale: string | undefined): UiCopy {
	return locale === 'en' ? en : zh;
}
