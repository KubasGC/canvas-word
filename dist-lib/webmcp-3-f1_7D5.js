import { w as C, y as j, X as L, t as k, z as T, a as A } from "./paintStyle-BQ5I26jn.js";
const c = (e) => Math.round(e * 100) / 100;
function B(e) {
  const o = { font: e.fontFamily, sizePx: e.fontSizePx };
  return e.bold && (o.bold = !0), e.italic && (o.italic = !0), e.underline && (o.underline = !0), e.strikethrough && (o.strike = !0), e.color && e.color !== "#000000" && (o.color = e.color), e.verticalAlign && (o.verticalAlign = e.verticalAlign), e.highlightColor && (o.highlight = e.highlightColor), e.link && (o.link = e.link), e.hidden && (o.hidden = !0), o;
}
function W(e, o) {
  const s = {
    x: c(e.x),
    width: c(e.width),
    startOffset: e.startOffset,
    endOffset: e.endOffset,
    style: B(e.style)
  };
  return o && (s.text = e.text), e.wordSpacingPx !== void 0 && (s.wordSpacingPx = c(e.wordSpacingPx)), e.offsetMap && (s.whitespaceCollapsed = !0), s;
}
function M(e, o, s) {
  const a = e.fragments.slice(0, s).map((p) => W(p, o)), r = {
    y: c(e.y),
    height: c(e.height),
    ascent: c(e.ascent),
    fragments: a
  };
  return e.fragments.length > s && (r.fragmentsTruncated = e.fragments.length - s), e.emptyOffset !== void 0 && (r.emptyOffset = e.emptyOffset), e.leaders && e.leaders.length > 0 && (r.leaderCount = e.leaders.length), r;
}
function $(e, o, s) {
  return {
    x: c(e.x),
    y: c(e.y),
    width: c(e.width),
    height: c(e.height),
    colWidths: e.colWidths.map(c),
    rows: e.rows.map((a) => ({
      y: c(a.y),
      height: c(a.height),
      cells: a.cells.map((r) => ({
        x: c(r.x),
        y: c(r.y),
        width: c(r.width),
        height: c(r.height),
        ...r.shading ? { shading: r.shading } : {},
        blocks: r.blocks.map((p) => R(p, o, s))
      }))
    }))
  };
}
function R(e, o, s) {
  const a = e.image ? "image" : e.table ? "table" : "paragraph", r = {
    blockId: e.blockId,
    kind: a,
    x: c(e.x),
    y: c(e.y),
    firstLineIndex: e.firstLineIndex
  };
  return e.marker && (r.marker = { text: e.marker.text, x: c(e.marker.x) }), e.toc && (r.toc = { numText: e.toc.numText, numX: c(e.toc.numX), targetId: e.toc.targetId }), e.image ? r.image = {
    width: c(e.image.width),
    height: c(e.image.height),
    // src can be a huge data: URL — report only its scheme/length, not the bytes.
    srcKind: e.image.src.slice(0, e.image.src.indexOf(":") + 1) || "unknown",
    srcLength: e.image.src.length,
    ...e.image.clip ? { clipped: !0 } : {}
  } : e.table ? r.table = $(e.table, o, s) : r.lines = e.lines.map((p) => M(p, o, s)), r;
}
function F(e, o) {
  if (e.blockId === o) return !0;
  if (e.table) {
    for (const s of e.table.rows)
      for (const a of s.cells) for (const r of a.blocks) if (F(r, o)) return !0;
  }
  return !1;
}
function D(e, o) {
  let s = e.blocks;
  return o.blockId && (s = s.filter((a) => F(a, o.blockId))), {
    index: e.index,
    number: e.number,
    widthPx: c(e.widthPx),
    heightPx: c(e.heightPx),
    marginPx: {
      top: c(e.marginPx.top),
      right: c(e.marginPx.right),
      bottom: c(e.marginPx.bottom),
      left: c(e.marginPx.left)
    },
    contentTopPx: c(e.contentTopPx),
    contentBottomPx: c(e.contentBottomPx),
    ...e.footnoteRuleY !== void 0 ? { footnoteRuleY: c(e.footnoteRuleY) } : {},
    ...e.endnoteRuleY !== void 0 ? { endnoteRuleY: c(e.endnoteRuleY) } : {},
    blockCount: e.blocks.length,
    headerBlocks: e.header?.length ?? 0,
    footerBlocks: e.footer?.length ?? 0,
    blocks: s.map((a) => R(a, o.includeText, o.maxFragmentsPerLine))
  };
}
function E(e, o = {}) {
  const s = o.includeText ?? !0, a = o.maxFragmentsPerLine ?? 200;
  let r = e.pages;
  o.page !== void 0 && (r = r.filter((m) => m.index === o.page));
  const p = {
    includeText: s,
    maxFragmentsPerLine: a,
    ...o.blockId !== void 0 ? { blockId: o.blockId } : {}
  };
  return {
    pageCount: e.pages.length,
    defaultPageWidthPx: c(e.pageWidthPx),
    defaultPageHeightPx: c(e.pageHeightPx),
    pages: r.map((m) => D(m, p))
  };
}
const Y = A, g = (e) => ({ content: [{ type: "text", text: e }] }), x = (e) => g(JSON.stringify(e, null, 2)), f = (e) => ({ content: [{ type: "text", text: e }], isError: !0 }), u = (e) => typeof e == "string" ? e : void 0, y = (e) => typeof e == "boolean" ? e : void 0, v = (e) => typeof e == "number" && Number.isFinite(e) ? e : void 0;
function O(e) {
  return [{ text: e, style: Y }];
}
function q(e) {
  const o = {}, s = y(e.matchCase);
  s !== void 0 && (o.matchCase = s);
  const a = y(e.wholeWord);
  return a !== void 0 && (o.wholeWord = a), o;
}
function z(e) {
  return C(e).map((o) => k(o.runs)).join(`
`);
}
function N(e, o) {
  const s = C(e);
  let a = o.anchor, r = o.focus, p = T(e, a.blockId), m = T(e, r.blockId);
  if ((p > m || p === m && a.offset > r.offset) && ([a, r] = [r, a], [p, m] = [m, p]), p < 0 || m < 0) {
    if (o.anchor.blockId === o.focus.blockId) {
      const t = j(e, o.anchor.blockId);
      if (t)
        return k(t.runs).slice(Math.min(o.anchor.offset, o.focus.offset), Math.max(o.anchor.offset, o.focus.offset));
    }
    return "";
  }
  if (p === m) return k(s[p].runs).slice(a.offset, r.offset);
  const d = [k(s[p].runs).slice(a.offset)];
  for (let t = p + 1; t < m; t++) d.push(k(s[t].runs));
  return d.push(k(s[m].runs).slice(0, r.offset)), d.join(`
`);
}
function J() {
  const e = globalThis;
  return e.document?.modelContext ?? e.navigator?.modelContext ?? null;
}
function U(e, o = {}, s = {}) {
  const a = s.modelContext ?? J();
  if (!a)
    return console.warn("[wordcanvas] agentTools enabled but no navigator.modelContext is available; tools not registered."), () => {
    };
  const r = new Set(s.capabilities ?? ["read", "suggest", "edit"]), p = s.name ? `${s.name}_` : "", m = new AbortController(), d = (t) => {
    const n = {
      ...t,
      name: p + t.name,
      execute: async (i) => {
        try {
          return await t.execute(i ?? {});
        } catch (l) {
          return f(`${t.name} failed: ${l instanceof Error ? l.message : String(l)}`);
        }
      }
    };
    a.registerTool(n, { signal: m.signal });
  };
  return d({
    name: "get_document",
    description: "Read the open document. format='text' returns plain text (one line per paragraph); format='json' returns the full document model (blocks, runs, styles, tables).",
    inputSchema: { type: "object", properties: { format: { type: "string", enum: ["text", "json"], description: "text (default) or json" } } },
    execute: (t) => {
      const n = e.getDocument();
      return (u(t.format) ?? "text") === "json" ? x(n) : g(z(n));
    }
  }), d({
    name: "get_selection",
    description: "Get the current caret/selection (anchor + focus positions) and the selected text.",
    inputSchema: { type: "object", properties: {} },
    execute: () => {
      const t = e.getSelection();
      return x(t ? { selection: t, text: N(e.getDocument(), t) } : { selection: null });
    }
  }), d({
    name: "search_document",
    description: "Find text in the document. Highlights matches and moves the selection to the first match. Returns the match count and current 1-based index.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Text to find" },
        matchCase: { type: "boolean" },
        wholeWord: { type: "boolean" }
      },
      required: ["query"]
    },
    execute: (t) => {
      const n = u(t.query);
      if (!n) return f("query is required");
      const i = e.search(n, q(t));
      return x({ total: i.total, current: i.index });
    }
  }), d({
    name: "inspect_layout",
    description: "Dump the laid-out geometry (pages, blocks, line boxes, text fragment positions in page-local CSS px) for debugging rendering / text-placement issues. Scope with page (0-based) and/or blockId to bound the payload.",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "number", description: "0-based page index to restrict to" },
        blockId: { type: "string", description: "Restrict to a single model block id" },
        includeText: { type: "boolean", description: "Include rendered fragment text (default true)" },
        maxFragmentsPerLine: { type: "number" }
      }
    },
    execute: (t) => {
      const n = {}, i = v(t.page);
      i !== void 0 && (n.page = i);
      const l = u(t.blockId);
      l && (n.blockId = l);
      const h = y(t.includeText);
      h !== void 0 && (n.includeText = h);
      const b = v(t.maxFragmentsPerLine);
      return b !== void 0 && (n.maxFragmentsPerLine = b), x(E(e.getLayoutTree(), n));
    }
  }), d({
    name: "get_document_stats",
    description: "Summary stats: page count, current page, paragraph count, and the collaboration doc id (if online).",
    inputSchema: { type: "object", properties: {} },
    execute: () => {
      const t = e.getLayoutInfo(), n = e.getDocument();
      return x({
        pageCount: t.pageCount,
        currentPage: t.currentPage,
        blockCount: n.blocks.length,
        paragraphCount: C(n).length,
        mode: e.getMode(),
        docId: o.docId?.() ?? null
      });
    }
  }), r.has("suggest") && (d({
    name: "set_mode",
    description: "Switch editor mode: 'edit' (direct edits), 'suggest' (edits become tracked changes), or 'view' (read-only). Returns whether the switch was allowed.",
    inputSchema: { type: "object", properties: { mode: { type: "string", enum: ["edit", "suggest", "view"] } }, required: ["mode"] },
    execute: (t) => {
      const n = u(t.mode);
      return n !== "edit" && n !== "suggest" && n !== "view" ? f("mode must be edit|suggest|view") : x({ ok: e.setMode(n), mode: e.getMode() });
    }
  }), d({
    name: "get_review",
    description: "Read the review overlay: tracked-change suggestions and comment threads.",
    inputSchema: { type: "object", properties: {} },
    execute: () => x(e.getReview())
  }), d({
    name: "add_comment",
    description: "Add a comment anchored to a text range. Provide 'find' to locate+select the text first, or comment on the current selection. Returns the new thread id.",
    inputSchema: {
      type: "object",
      properties: {
        body: { type: "string", description: "Comment text" },
        find: { type: "string", description: "Optional: text to find and anchor the comment to" }
      },
      required: ["body"]
    },
    execute: (t) => {
      const n = u(t.body);
      if (!n) return f("body is required");
      const i = u(t.find);
      if (i && e.search(i).total === 0)
        return f(`text not found: ${i}`);
      if (!e.getSelection()) return f("no selection to anchor the comment (pass 'find' or select first)");
      const l = e.addComment(O(n));
      return i && e.searchClear(), l ? x({ threadId: l }) : f("could not add comment (view mode or empty selection)");
    }
  }), d({
    name: "reply_to_comment",
    description: "Reply to an existing comment thread by id.",
    inputSchema: { type: "object", properties: { threadId: { type: "string" }, body: { type: "string" } }, required: ["threadId", "body"] },
    execute: (t) => {
      const n = u(t.threadId), i = u(t.body);
      return !n || !i ? f("threadId and body are required") : (e.replyToComment(n, O(i)), g("replied"));
    }
  }), d({
    name: "resolve_thread",
    description: "Resolve (or reopen) a comment thread by id.",
    inputSchema: { type: "object", properties: { threadId: { type: "string" }, resolved: { type: "boolean", description: "default true" } }, required: ["threadId"] },
    execute: (t) => {
      const n = u(t.threadId);
      return n ? (e.resolveThread(n, y(t.resolved) ?? !0), g("done")) : f("threadId is required");
    }
  }), d({
    name: "accept_suggestion",
    description: "Accept a tracked-change suggestion by id, or all suggestions when id is omitted.",
    inputSchema: { type: "object", properties: { id: { type: "string", description: "Suggestion id; omit to accept all" } } },
    execute: (t) => {
      const n = u(t.id);
      return n ? e.acceptSuggestion(n) : e.acceptAllSuggestions(), g(n ? `accepted ${n}` : "accepted all");
    }
  }), d({
    name: "reject_suggestion",
    description: "Reject a tracked-change suggestion by id, or all suggestions when id is omitted.",
    inputSchema: { type: "object", properties: { id: { type: "string", description: "Suggestion id; omit to reject all" } } },
    execute: (t) => {
      const n = u(t.id);
      return n ? e.rejectSuggestion(n) : e.rejectAllSuggestions(), g(n ? `rejected ${n}` : "rejected all");
    }
  })), r.has("edit") && (d({
    name: "replace_text",
    description: "Find text and replace it. all=true replaces every match (returns the count); otherwise replaces the first match.",
    inputSchema: {
      type: "object",
      properties: {
        find: { type: "string" },
        replaceWith: { type: "string" },
        all: { type: "boolean" },
        matchCase: { type: "boolean" },
        wholeWord: { type: "boolean" }
      },
      required: ["find", "replaceWith"]
    },
    execute: (t) => {
      const n = u(t.find), i = u(t.replaceWith);
      if (n === void 0 || i === void 0) return f("find and replaceWith are required");
      if (e.search(n, q(t)).total === 0)
        return e.searchClear(), f(`text not found: ${n}`);
      let h;
      return y(t.all) ? h = e.searchReplaceAll(i) : (e.searchReplaceCurrent(i), h = 1), e.searchClear(), x({ replaced: h });
    }
  }), d({
    name: "insert_text",
    description: "Insert text at the current selection (replacing it if it's a range). Pass 'find' to first select a target — note this REPLACES the found text; use replace_text for plain replacement.",
    inputSchema: { type: "object", properties: { text: { type: "string" }, find: { type: "string" } }, required: ["text"] },
    execute: async (t) => {
      const n = u(t.text);
      if (n === void 0) return f("text is required");
      const i = u(t.find);
      if (i && e.search(i).total === 0)
        return e.searchClear(), f(`text not found: ${i}`);
      if (!e.getSelection()) return f("no selection (pass 'find' or select_range first)");
      const { insertText: l } = await import("./editorApp-DLE0wsjR.js").then((h) => h.c);
      return e.dispatch(l(n)), i && e.searchClear(), g("inserted");
    }
  }), d({
    name: "format_text",
    description: "Apply character formatting to a range. Pass 'find' to target text, or format the current selection. clear=true resets bold/italic/underline/strikethrough/highlight.",
    inputSchema: {
      type: "object",
      properties: {
        find: { type: "string" },
        bold: { type: "boolean" },
        italic: { type: "boolean" },
        underline: { type: "boolean" },
        strikethrough: { type: "boolean" },
        color: { type: "string", description: "CSS color, e.g. #c00" },
        fontFamily: { type: "string" },
        fontSizePx: { type: "number" },
        highlightColor: { type: "string" },
        clear: { type: "boolean" }
      }
    },
    execute: (t) => {
      const n = u(t.find);
      if (n && e.search(n).total === 0)
        return e.searchClear(), f(`text not found: ${n}`);
      if (!e.getSelection()) return f("no selection (pass 'find' or select_range first)");
      let i;
      if (y(t.clear))
        i = { bold: !1, italic: !1, underline: !1, strikethrough: !1, highlightColor: void 0 };
      else {
        i = {};
        const l = y(t.bold);
        l !== void 0 && (i.bold = l);
        const h = y(t.italic);
        h !== void 0 && (i.italic = h);
        const b = y(t.underline);
        b !== void 0 && (i.underline = b);
        const S = y(t.strikethrough);
        S !== void 0 && (i.strikethrough = S);
        const w = u(t.color);
        w && (i.color = w);
        const I = u(t.fontFamily);
        I && (i.fontFamily = I);
        const P = v(t.fontSizePx);
        P !== void 0 && (i.fontSizePx = P);
        const _ = u(t.highlightColor);
        _ && (i.highlightColor = _);
      }
      return e.setCharStyle(i), n && e.searchClear(), g("formatted");
    }
  }), d({
    name: "set_alignment",
    description: "Set paragraph alignment of the current selection: left | center | right | justify.",
    inputSchema: { type: "object", properties: { align: { type: "string", enum: ["left", "center", "right", "justify"] } }, required: ["align"] },
    execute: (t) => {
      const n = u(t.align);
      return n !== "left" && n !== "center" && n !== "right" && n !== "justify" ? f("invalid align") : (e.align(n), g("aligned"));
    }
  }), d({
    name: "select_range",
    description: "Set the selection to an explicit range using model positions (block id + UTF-16 offset). Use get_document(json) / inspect_layout to discover block ids.",
    inputSchema: {
      type: "object",
      properties: {
        anchorBlockId: { type: "string" },
        anchorOffset: { type: "number" },
        focusBlockId: { type: "string" },
        focusOffset: { type: "number" }
      },
      required: ["anchorBlockId", "anchorOffset", "focusBlockId", "focusOffset"]
    },
    execute: (t) => {
      const n = u(t.anchorBlockId), i = v(t.anchorOffset), l = u(t.focusBlockId), h = v(t.focusOffset);
      if (n === void 0 || i === void 0 || l === void 0 || h === void 0) return f("anchor/focus block id + offset are required");
      const b = e.getDocument();
      if (!j(b, n)) return f(`anchor block '${n}' not found`);
      if (!j(b, l)) return f(`focus block '${l}' not found`);
      const S = (w, I) => Math.max(0, Math.min(w, L(b, I).length));
      return e.setSelection({ anchor: { blockId: n, offset: S(i, n) }, focus: { blockId: l, offset: S(h, l) } }), g("selection set");
    }
  }), d({
    name: "undo",
    description: "Undo the last edit.",
    inputSchema: { type: "object", properties: {} },
    execute: () => (e.undo(), g("undone"))
  }), d({
    name: "redo",
    description: "Redo the last undone edit.",
    inputSchema: { type: "object", properties: {} },
    execute: () => (e.redo(), g("redone"))
  }), o.setDocument && d({
    name: "set_document",
    description: "Replace the entire document with a new document model (JSON, same shape as get_document(json) returns). Drops undo history — use sparingly.",
    inputSchema: { type: "object", properties: { json: { type: "string", description: "Document model as a JSON string" } }, required: ["json"] },
    execute: (t) => {
      const n = u(t.json);
      if (!n) return f("json is required");
      let i;
      try {
        i = JSON.parse(n);
      } catch (l) {
        return f(`invalid JSON: ${l instanceof Error ? l.message : String(l)}`);
      }
      return o.setDocument(i), g("document replaced");
    }
  })), () => m.abort();
}
export {
  U as registerAgentTools
};
