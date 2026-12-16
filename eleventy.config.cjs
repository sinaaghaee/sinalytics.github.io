module.exports = function (eleventyConfig) {
  // Keep the existing profile pages and assets at their current URLs.
  eleventyConfig.addPassthroughCopy("*.html");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("cv.pdf");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("docs/**");

  // Open external links in posts in a new tab, like the rest of the site.
  eleventyConfig.amendLibrary("md", (md) => {
    const defaultOpen = md.renderer.rules.link_open ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
    md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
      const href = tokens[idx].attrGet("href") || "";
      if (/^https?:\/\//.test(href)) {
        tokens[idx].attrSet("target", "_blank");
        tokens[idx].attrSet("rel", "noopener");
      }
      return defaultOpen(tokens, idx, options, env, self);
    };
  });

  eleventyConfig.addFilter("readingTime", function (content = "") {
    const words = content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 180));
  });
  eleventyConfig.addFilter("postDate", function (date) {
    return new Intl.DateTimeFormat("en-US", {
      month: "long", day: "numeric", year: "numeric", timeZone: "UTC"
    }).format(date);
  });
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addGlobalData("site", {
    title: "Sina Aghaee", author: "Sina Aghaee", url: "https://sinalytics.net"
  });

  return {
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: { input: ".", includes: "_includes", output: "_site" }
  };
};
