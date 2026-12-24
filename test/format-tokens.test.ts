import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatTokens } from "../src/shared/format-tokens.js";

describe("formatTokens", () => {
  it("小于千保持原样", () => {
    assert.equal(formatTokens(0), "0");
    assert.equal(formatTokens(224), "224");
    assert.equal(formatTokens(999), "999");
  });

  it("千级用 K 缩写", () => {
    assert.equal(formatTokens(1000), "1K");
    assert.equal(formatTokens(1500), "1.5K");
    assert.equal(formatTokens(9999), "10K");
  });

  it("万级用万，不出现长数字", () => {
    assert.equal(formatTokens(10000), "1万");
    assert.equal(formatTokens(23076), "2.3万");
    assert.equal(formatTokens(23300), "2.3万");
    assert.equal(formatTokens(99990000), "9999万");
  });

  it("超过万逐级升级单位", () => {
    assert.equal(formatTokens(1e8), "1亿");
    assert.equal(formatTokens(2.35e8), "2.4亿");
    assert.equal(formatTokens(1e12), "1兆");
    assert.equal(formatTokens(3.14e12), "3.1兆");
  });

  it("异常值安全回退为 0", () => {
    assert.equal(formatTokens(Number.NaN), "0");
    assert.equal(formatTokens(-5), "0");
    assert.equal(formatTokens(Number.POSITIVE_INFINITY), "0");
    assert.equal(formatTokens(Number.NEGATIVE_INFINITY), "0");
  });
});
