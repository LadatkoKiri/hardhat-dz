import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("Counter", async () => {
  it("starts at zero and increments", async () => {
    const { viem } = await network.connect();
    const counter = await viem.deployContract("Counter");
    assert.equal(await counter.read.x(), 0n);
    await counter.write.inc();
    assert.equal(await counter.read.x(), 1n);
  });
});
