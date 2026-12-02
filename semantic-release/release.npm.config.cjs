module.exports = {
    branches: ["main"],
    plugins: [
        [
            "@semantic-release/commit-analyzer",
            {
                preset: "conventionalcommits",
                // 0.x jusqu'à l'ouverture publique : un changement cassant donne une mineure, jamais 1.0.0.
                // À retirer à l'ouverture (docs/ops/ci.md).
                releaseRules: [{ breaking: true, release: "minor" }],
            },
        ],
        [
            "@semantic-release/release-notes-generator",
            {
                preset: "conventionalcommits",
            },
        ],
        "@semantic-release/changelog",
        [
            "@semantic-release/npm",
            {
                npmPublish: false,
            },
        ],
        [
            "@semantic-release/git",
            {
                assets: ["CHANGELOG.md", "package.json", "package-lock.json"],
                message: "chore(release): ${nextRelease.version} [skip ci]",
            },
        ],
        "@semantic-release/github",
    ],
};

