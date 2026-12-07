/**
 * eleventy.config.js — the control center for the whole site.
 *
 * This file tells Eleventy:
 *   1. which files to copy over untouched (CSS, images)
 *   2. what a "post" is (any .md file in src/posts/)
 *   3. how to format dates
 *   4. where input lives (src/) and where output goes (_site/)
 */

module.exports = function (eleventyConfig) {
  // ---- 1. Files that should be copied to the output exactly as-is ----
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/assets");

  // ---- 2. The "posts" collection ----
  // Every .md file inside src/posts/ becomes part of collections.posts,
  // automatically sorted oldest → newest by the `date` in its front matter.
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/posts/*.md")
  );

  // A list of every tag with how many posts use it, for the "all tags" page (tags/index.html).
  eleventyConfig.addCollection("tagList", (collectionApi) => {
    const counts = {};
    collectionApi.getFilteredByGlob("src/posts/*.md").forEach((post) => {
      (post.data.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
    });
    return Object.keys(counts).sort().map((name) => ({ name, count: counts[name] }));
  });

  // ---- 3. Date filter: 2026-07-10 → "July 10, 2026" ----
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    const d = new Date(dateObj);
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    // getUTC* avoids the classic "my post shows the wrong day" timezone bug
    return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
  });

  // ---- 4. Folder layout + engine settings ----
  return {
    dir: {
      input: "src",        // your source files
      includes: "_includes", // layouts and reusable snippets
      output: "_site",     // the generated site (never edit, never commit)
    },
    // Don't run a template engine over markdown files — posts are just
    // plain markdown, so things like {{ }} in your writing can't break a build.
    markdownTemplateEngine: false,
  };
};
