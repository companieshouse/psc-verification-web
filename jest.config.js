module.exports = {
    roots: [
        "<rootDir>"
    ],
    testPathIgnorePatterns: [
        "/node_modules/",
        "/dist/"
    ],
    collectCoverage: false,
    collectCoverageFrom: [
        "./src/**/*.ts"
    ],
    coveragePathIgnorePatterns: [
        "/src/bin/"
    ],
    preset: "ts-jest",
    testEnvironment: "node",
    verbose: true,
    testMatch: [
        "**/test/**/*.unit.[jt]s",
        "**/test/**/*.int.[jt]s"
    ],
    transform: {
        "^.+\\.tsx?$": ["ts-jest", { diagnostics: false }],
        "^.+/node_modules/css-what/.+\\.js$": ["ts-jest", { diagnostics: false, tsconfig: { allowJs: true, module: "commonjs", esModuleInterop: true } }]
    },
    transformIgnorePatterns: [
        "/node_modules/(?!css-what/)"
    ],
    globalSetup: "./test/global.setup.ts",
    moduleNameMapper: {
        "^axios$": require.resolve("axios")
    }
};
