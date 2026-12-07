// Applies to every .md file in this folder automatically:
//   - wraps it in the post layout
//   - outputs it at blog/<filename>.html
//   - tells the layout it lives one level deep (for ../style.css etc.)
module.exports = {
  layout: "layouts/post.njk",
  basePath: "../",
  postFont: true,   // base.njk preloads the post font on pages that use it
  permalink: (data) => `blog/${data.page.fileSlug}.html`,
};
