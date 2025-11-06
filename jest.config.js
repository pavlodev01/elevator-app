export default {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  moduleFileExtensions: ["ts", "tsx", "js", "jsx"],
  testMatch: ["<rootDir>/src/**/*.test.(ts|tsx|js|jsx)"],
  setupFilesAfterEnv: ["<rootDir>/setupTests.ts"],
};
