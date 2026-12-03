// Settings for `npx hardhat coverage` (solidity-coverage).
// The coverage tool adds extra code to every function, which pushes some functions over
// Solidity's "stack too deep" limit. The Yul optimizer setting below fixes that.
// BaselineFlightLog is only used for the gas study, so it is not measured.
module.exports = {
  configureYulOptimizer: true,
  skipFiles: ["baseline/BaselineFlightLog.sol", "interfaces/"],
};
