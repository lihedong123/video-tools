import {
  alternatives,
  categories,
  collections,
  comparisons,
  tools
} from "./data/catalog";

const siteUrl = "https://aivideostack.com";

const routes = [
  "/",
  "/tools",
  "/submit",
  "/about",
  ...tools.map((tool) => `/tools/${tool.slug}`),
  ...categories.map((category) => `/categories/${category.slug}`),
  ...alternatives.map((item) => `/alternatives/${item.tool}`),
  ...comparisons.map((comparison) => `/compare/${comparison.slug}`),
  ...collections.map((collection) => `/best/${collection.slug}`)
];

export default defineNuxtConfig({
  compatibilityDate: "2026-05-29",
  devtools: { enabled: false },
  modules: ["@element-plus/nuxt", "@nuxtjs/i18n", "@nuxtjs/sitemap"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#101820" }
      ],
      link: [{ rel: "icon", href: "/favicon.svg" }]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl
    }
  },
  i18n: {
    defaultLocale: "en",
    strategy: "no_prefix",
    detectBrowserLanguage: false,
    locales: [
      { code: "en", name: "English", file: "en.json" },
      { code: "zh", name: "中文", file: "zh.json" }
    ]
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes
    }
  },
  site: {
    url: siteUrl,
    name: "AI Video Stack"
  },
  sitemap: {
    urls: routes
  },
  routeRules: {
    "/**": { prerender: true }
  }
});
