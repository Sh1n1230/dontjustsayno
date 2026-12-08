import site from "./src/_data/site.js";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // OGP や hreflang 用の絶対 URL．pathPrefix を付けたうえで origin と結合する．
  const urlFilter = eleventyConfig.getFilter("url");
  eleventyConfig.addFilter("absoluteUrl", (path) => new URL(urlFilter(path), site.origin).href);

  eleventyConfig.addFilter("availableLanguages", (languages) => languages.filter((l) => l.available));
}

export const config = {
  dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
  pathPrefix: site.pathPrefix,
  templateFormats: ["njk"],
  htmlTemplateEngine: "njk",
};
