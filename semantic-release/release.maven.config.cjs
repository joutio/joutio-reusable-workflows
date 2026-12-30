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
            "@semantic-release/exec",
            {
                prepareCmd:
                    "mvn -B versions:set -DnewVersion=${nextRelease.version} -DgenerateBackupPoms=false",
                publishCmd:
                    "mvn -B deploy -DskipTests",
                successCmd:
                    "mvn -B versions:set -DnewVersion=${nextRelease.version}-SNAPSHOT -DgenerateBackupPoms=false " +
                    "&& git add pom.xml " +
                    "&& git remote set-url origin \"https://x-access-token:$GITHUB_TOKEN@github.com/$GITHUB_REPOSITORY.git\" " +
                    "&& git commit -m \"chore: next development version ${nextRelease.version}-SNAPSHOT [skip ci]\" " +
                    "&& git push origin HEAD",
            },
        ],
        [
            "@semantic-release/git",
            {
                assets: ["CHANGELOG.md", "pom.xml"],
                message: "chore(release): ${nextRelease.version} [skip ci]"
            },
        ],
        "@semantic-release/github",
    ],
};

