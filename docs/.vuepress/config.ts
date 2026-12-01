import process from 'node:process'
import { viteBundler } from '@vuepress/bundler-vite'
import { webpackBundler } from '@vuepress/bundler-webpack'
import { redirectPlugin } from '@vuepress/plugin-redirect'
import { registerComponentsPlugin } from '@vuepress/plugin-register-components'
import { slimsearchPlugin } from '@vuepress/plugin-slimsearch'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { getDirname, path } from 'vuepress/utils'

import { head, navbarZh, sidebarZh } from './configs/index.js'

const __dirname = getDirname(import.meta.url)

export default defineUserConfig({
  // set site base to default value
  base: '/',

  // extra tags in `<head>`
  head,

  // site-level locales config
  locales: {
    '/zh/': {
      lang: 'zh-CN',
      title: 'TShock中文插件库',
      description: '插件&工具&BOT',
    },
  },

  // specify bundler via environment variable
  bundler:
    process.env.DOCS_BUNDLER === 'webpack' ? webpackBundler() : viteBundler(),

  // configure default theme
  theme: defaultTheme({
    hostname: 'http://docs.terraria.ink',
    logo: '/images/hero.png',
    logoLink: '/zh/',
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/UnrealMultiple/TShockPlugin',
      },
    ],

    contributors: false,
    // theme-level locales config
    locales: {
      '/zh/': {
        label: '简体中文',
        lang: 'zh-CN',
        nav: navbarZh,
        sidebar: sidebarZh,
        lastUpdated: {
          text: '上次更新',
        },
        contributorsText: '贡献者',
        tip: '提示',
        warning: '注意',
        danger: '警告',
        important: '重要',
        note: '备注',
        outline: {
          label: '本页目录',
        },
        docFooter: {
          prev: '上一篇',
          next: '下一篇',
        },
        notFound: {
          code: '404',
          title: '没有找到你要的网页捏...',
          quote: '但是掉了591 铂金 60 金 15 银 3 铜',
          link: '/zh/',
          linkText: '返回首页',
        },
        langMenuLabel: '选择语言',
        darkModeSwitchLabel: '切换颜色模式',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '切换侧边栏',
        returnToTopLabel: '返回顶部',
        navMenuLabel: '主导航',
        mobileMenuLabel: '菜单',
        extraMenuLabel: '更多',
        skipToContentLabel: '跳转到正文',
      },
    },

    themePlugins: {
      git: true,
      icon: {
        prefix: 'lucide:',
      },
      copyCode: {
        showInMobile: true,
      },
      shiki: {
        themes: {
          light: 'one-light',
          dark: 'one-dark-pro',
        },
        lineNumbers: false,
      },
    },
  }),

  // configure markdown
  markdown: {
    importCode: {
      handleImportPath: (importPath) => {
        if (importPath.startsWith('@vuepress/')) {
          const packageName = importPath.match(/^(@vuepress\/[^/]*)/)![1]
          return importPath.replace(
            packageName,
            path.dirname(import.meta.resolve(`${packageName}/package.json`)),
          )
        }
        return importPath
      },
    },
  },

  // use plugins
  plugins: [
    redirectPlugin({
      config: {
        '/zh/caibot/CaiBotLite.html': '/zh/other/CaiBotLite.html',
        '/': '/zh/',
        '/zh/EconomicsAPI/': '/zh/guide/EconomicsAPI.html#进度限制',
      },
    }),
    slimsearchPlugin({
      indexContent: true,
    }),
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components'),
    }),
  ],

  extendsPage: (page) => {
    if (
      (page.frontmatter.type === 'home' || page.frontmatter.home) &&
      Array.isArray(page.frontmatter.actions)
    ) {
      page.frontmatter.heroActions = page.frontmatter.actions
      delete page.frontmatter.actions
    }
  },
})
