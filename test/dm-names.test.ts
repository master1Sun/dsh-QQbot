import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mergeDmNames, normalizeDmNames } from "../src/host/infra/dm-names.js";

describe("dm-names", () => {
  it("归一化读盘数据，剔除脏条目", () => {
    assert.deepEqual(normalizeDmNames(null), {});
    assert.deepEqual(normalizeDmNames([]), {});
    assert.deepEqual(
      normalizeDmNames({ A: "  张三  ", B: "", C: 123, D: "   " , E: "李四" }),
      { A: "张三", E: "李四" },
    );
  });

  it("合并时只补空白项，不覆盖已学到的名称", () => {
    const map = new Map<string, string>([["A", "新昵称"]]);
    assert.equal(mergeDmNames(map, { A: "旧昵称", B: "王五", C: "" }), true);
    assert.equal(map.get("A"), "新昵称");
    assert.equal(map.get("B"), "王五");
    assert.equal(map.has("C"), false);
    assert.equal(mergeDmNames(map, { A: "别的", B: "别的" }), false);
  });
});
