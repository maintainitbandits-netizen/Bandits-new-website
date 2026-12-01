// Inline markdown for authored long-form copy: **bold** and [link text](/path).
// Same rules as the blog renderer (BlogPost.jsx). Only used on trusted,
// site-authored strings — never on user input.
export const mdInline = (t) => String(t)
  .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-green-400 hover:underline">$1</a>');
