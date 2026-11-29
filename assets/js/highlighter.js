const KW = {
  java: "abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits non-sealed yield true false null".split(
    " ",
  ),
  python:
    "def return with as for in if elif else import from class lambda try except finally raise while and or not is none true false pass yield async await del global assert break continue match case".split(
      " ",
    ),
  javascript:
    "const let var function return if else for while do class extends new this try catch finally throw async await import export from of in typeof instanceof null undefined true false break continue switch case default delete void yield static get set".split(
      " ",
    ),
  typescript:
    "const let var function return if else for while do class extends new this try catch finally throw async await import export from of in typeof instanceof null undefined true false break continue switch case default interface type enum implements public private protected readonly namespace declare keyof unknown never any string number boolean as satisfies".split(
      " ",
    ),
  go: "func package import return if else for range go defer chan var const type struct interface map make new nil true false select switch case default break continue string int int64 float64 bool byte error rune".split(
    " ",
  ),
  rust: "fn let mut const struct enum impl pub use match if else for in loop while return some none ok err trait where as move ref static self super crate dyn true false".split(
    " ",
  ),
  bash: "if then elif else fi for while do done case esac function in local export return set readonly trap shift".split(
    " ",
  ),
  sql: "select from where group by order having limit offset join inner left right full outer on as and or not in is null like between insert into values update set delete create table primary key foreign references alter drop index view with union all distinct case when then end asc desc count sum avg min max now interval over partition rows exists".split(
    " ",
  ),
};

const HASH_LANGS = ["python", "bash", "yaml", "dockerfile", "ruby", "toml"];
const SLASH_LANGS = [
  "java",
  "javascript",
  "typescript",
  "go",
  "rust",
  "c",
  "cpp",
];

const R_STR_D = String.raw`"(?:[^"\\\n]|\\.)*"`;
const R_STR_S = String.raw`'(?:[^'\\\n]|\\.)*'`;
const R_HASH = String.raw`#[^\n]*`;
const R_SLASH = String.raw`\/\/[^\n]*`;
const R_DASH = String.raw`--[^\n]*`;
const R_NUM = String.raw`\b\d+(?:\.\d+)?\b`;

// Escape code text so code cannot accidentally create HTML elements.
function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Add lightweight syntax spans for supported languages.
export function highlightCode(src, lang) {
  if (!src) return src;
  const kw = KW[lang] || [];
  const parts = [R_STR_D, R_STR_S];
  if (SLASH_LANGS.includes(lang)) parts.push(R_SLASH);
  if (HASH_LANGS.includes(lang)) parts.push(R_HASH);
  if (lang === "sql") parts.push(R_DASH);
  parts.push(R_NUM);
  if (kw.length) parts.push("\\b(?:" + kw.join("|") + ")\\b");

  const re = new RegExp(parts.join("|"), "gi");
  let out = "",
    last = 0,
    m;

  while ((m = re.exec(src)) !== null) {
    if (m.index === re.lastIndex) {
      re.lastIndex++;
      continue;
    }
    out += escHtml(src.slice(last, m.index));
    const tok = m[0];
    let cls = "tok-num";
    if (/^["']/.test(tok)) cls = "tok-str";
    else if (/^(?:\/\/|#|--)/.test(tok)) cls = "tok-com";
    else if (kw.includes(tok.toLowerCase())) cls = "tok-kw";
    out += `<span class="${cls}">${escHtml(tok)}</span>`;
    last = re.lastIndex;
  }
  return out + escHtml(src.slice(last));
}
