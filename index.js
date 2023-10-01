const cheerio = require("cheerio");
const fs = require("fs");
const prettier = require("prettier")

for (const file of fs.readdirSync(".")) {
  (async () => {
    if (!file.includes(".htm")) return;
  
    const $ = cheerio.load(fs.readFileSync(file, { encoding: "latin1" }));

    $("*").unwrap("font")
  
    $("script").remove();
    $("noscript").remove();
    $("frameset").remove();
    $("noframeset").remove();
    $("a").each((i, el) => {
      const href = $(el).attr("href");

      if (href) {
        $(el).attr("href", href.replace(".htm", ""))
      }
    })
    $("table, tr, td, th, tbody, thead, tfoot").each((i, el) => {
      $(el).removeAttr("width")
      $(el).removeAttr("style")
      $(el).removeAttr("valign")
      $(el).removeAttr("cellspacing")
      $(el).removeAttr("cellpadding")
    })
  
    fs.writeFileSync(file.replace(".htm", ".md"), await prettier.format($("body").html(), { parser: "html" }));
  })();
}
