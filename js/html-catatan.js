/* Proyeksi format catatan: HTML dibaca di template inert, lalu dibangun ulang
   hanya dari tag dan atribut yang didukung editor. Tidak menyalin DOM mentah. */
window.ANodesHtmlCatatan = (() => {
  'use strict';
  const htmlNamespace = 'http://www.w3.org/1999/xhtml';
  const format = new Set('a b blockquote br caption code col colgroup dd del div dl dt em font h1 h2 h3 h4 h5 h6 hr i img li mark ol p pre s small span strike strong sub sup table tbody td th thead tfoot tr u ul'.split(' '));
  const skip = new Set('base button embed form iframe input link meta noscript object script select style template textarea'.split(' '));
  const warna = /^(?:#[\da-f]{3,8}|[a-z]{1,24}|rgba?\([\d.,%\s]+\))$/i;
  const gaya = new Map([
    ['color', warna], ['background-color', warna],
    ['text-align', /^(left|right|center|justify|start|end)$/],
    ['font-weight', /^(normal|bold|[1-9]00)$/], ['font-style', /^(normal|italic|oblique)$/],
    ['text-decoration', /^(none|underline|line-through)$/],
    ['font-size', /^\d{1,3}(?:\.\d{1,2})?(?:px|pt|em|rem|%)$/],
    ['font-family', /^[\w\s,'"-]{1,100}$/],
  ]);

  function tautan(value) {
    if (!/^(?:https?:\/\/|mailto:)/i.test(value) || /[\u0000-\u0020\u007f]/.test(value)) return false;
    try {
      const url = new URL(value);
      return ['http:', 'https:', 'mailto:'].includes(url.protocol) && !url.username && !url.password;
    } catch { return false; }
  }

  function saring(html) {
    const sumber = document.createElement('template');
    sumber.innerHTML = html;
    const hasil = document.createElement('template');
    const tugas = [[sumber.content, hasil.content]];
    while (tugas.length) {
      const [asal, tujuan] = tugas.pop();
      for (const node of asal.childNodes) {
        if (node.nodeType === 3) { tujuan.append(document.createTextNode(node.data)); continue; }
        if (node.nodeType !== 1 || node.namespaceURI !== htmlNamespace || skip.has(node.localName)) continue;
        const tag = node.localName;
        if (!format.has(tag)) {
          const wadah = document.createElement('span');
          tujuan.append(wadah);
          tugas.push([node, wadah]);
          continue;
        }
        const el = document.createElement(tag);
        if (tag === 'ul' && node.classList.contains('anodes-ico')) el.className = 'anodes-ico';
        if (tag === 'a') {
          const href = node.getAttribute('href') || '';
          if (tautan(href)) {
            el.setAttribute('href', href);
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener noreferrer');
          }
        }
        if (tag === 'img') {
          const src = node.getAttribute('src') || '';
          if (!/^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/]+=*$/i.test(src)) {
            tujuan.append(document.createTextNode(node.getAttribute('alt') || ''));
            continue;
          }
          el.setAttribute('src', src);
          el.setAttribute('alt', node.getAttribute('alt') || '');
        }
        if (tag === 'td' || tag === 'th') {
          for (const key of ['colspan', 'rowspan']) {
            const value = node.getAttribute(key);
            if (value && /^[1-9]\d{0,2}$/.test(value)) el.setAttribute(key, value);
          }
        }
        if (tag === 'font') {
          const color = node.getAttribute('color');
          const size = node.getAttribute('size');
          const face = node.getAttribute('face');
          if (color && warna.test(color)) el.setAttribute('color', color);
          if (size && /^[1-7]$/.test(size)) el.setAttribute('size', size);
          if (face && gaya.get('font-family').test(face)) el.setAttribute('face', face);
        }
        const styles = (node.getAttribute('style') || '').split(';').flatMap(part => {
          const [key, value, ...extra] = part.split(':').map(s => s.trim().toLowerCase());
          return !extra.length && value && gaya.get(key)?.test(value) ? [key + ': ' + value] : [];
        });
        if (styles.length) el.setAttribute('style', styles.join('; '));
        tujuan.append(el);
        if (node.childNodes.length) tugas.push([node, el]);
      }
    }
    return hasil.innerHTML;
  }
  return { saring };
})();
