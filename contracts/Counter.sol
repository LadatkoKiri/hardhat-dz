// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Counter {
    uint256 public x;

    function inc() public {
        x += 1;
    }

    function incBy(uint256 value) public {
        x += value;
    }
}
