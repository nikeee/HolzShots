import { defineConfig } from "vitepress"

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "HolzShots",
  description: "A lightweight screenshot utility that gets out of your way.",
  outDir: "dist",
  head: [
    // TODO: Most of them are not needed for iOS icons, clean up later
    [
      "link",
      { rel: "apple-touch-icon-precomposed", sizes: "120x120", href: "assets/img/120x120.png" },
    ],
    [
      "link",
      { rel: "apple-touch-icon-precomposed", sizes: "512x512", href: "assets/img/512x512.png" },
    ],
    [
      "script",
      {
        defer: "",
        src: "https://stats.holzshots.net/script.js",
        "data-website-id": "5159c886-ea72-451c-9a6f-0ce3ba51f9f2",
        "data-domains": "holzshots.net",
      },
    ],
    [
      "script",
      {},
      // Umami only counts page views by itself
      `
      addEventListener("click", e => {
        const a = e.target.closest?.("a[href^=http]");
        if (a && a.host !== location.host) window.umami?.track(a.pathname.endsWith(".zip") ? "download" : "outlink", { url: a.href });
      }, true);
      `,
    ],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "Getting Started", link: "/getting-started" },
      { text: "Source", link: "https://github.com/nikeee/HolzShots" },
    ],

    sidebar: [
      {
        text: "Examples",
        items: [
          { text: "Issues", link: "https://github.com/nikeee/HolzShots/issues" },
          // { text: "Runtime API Examples", link: "/api-examples" }
        ]
      }
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/nikeee/HolzShots" }
    ]
  }
})
