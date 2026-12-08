// サイト全体の設定（言語に依存しないもの）．
// pathPrefix はリポジトリ名に合わせる．eleventy.config.js もここから読む．
export default {
  origin: "https://sh1n1230.github.io",
  pathPrefix: "/dontjustsayno/",
  repository: "https://github.com/Sh1n1230/dontjustsayno",
  // 英語版ができるまでは "ja"．英語版を公開したら "en" にし，ルートを英語版にする．
  defaultLanguage: "ja",
  // path はその言語のトップページ．available: false の言語は言語切替・hreflang に出さない．
  languages: [
    { code: "ja", label: "日本語", path: "/ja/", available: true },
    { code: "en", label: "English", path: "/", available: false },
  ],
  relatedSites: [
    { name: "nohello.net", url: "https://nohello.net/" },
    { name: "dontasktoask.com", url: "https://dontasktoask.com/" },
    { name: "nometa.xyz", url: "https://nometa.xyz/" },
    { name: "nomeatproxy.com", url: "https://nomeatproxy.com/" },
  ],
};
