import { expect } from "chai";
import { ethers } from "hardhat";

describe("Counter", function () {
  it("starts at zero", async function () {
    const counter = await ethers.deployContract("Counter");
    expect(await counter.count()).to.equal(0);
  });

  it("increments and decrements", async function () {
    const counter = await ethers.deployContract("Counter");
    await counter.increment();
    expect(await counter.count()).to.equal(1);
    await counter.decrement();
    expect(await counter.count()).to.equal(0);
  });
});
