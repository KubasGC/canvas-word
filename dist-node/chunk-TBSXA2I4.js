import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);

// src/recalc/recalcToc.ts
function pageOfBlockMap(tree) {
  const pageOfBlock = /* @__PURE__ */ new Map();
  const scan = (blocks, pageNum) => {
    for (const pb of blocks) {
      if (!pageOfBlock.has(pb.blockId)) pageOfBlock.set(pb.blockId, pageNum);
      if (pb.table) for (const row of pb.table.rows) for (const cell of row.cells) scan(cell.blocks, pageNum);
    }
  };
  for (const pg of tree.pages) scan(pg.blocks, pg.number);
  return pageOfBlock;
}

export {
  pageOfBlockMap
};
//# sourceMappingURL=chunk-TBSXA2I4.js.map
