const { withAppBuildGradle, withGradleProperties } = require("expo/config-plugins");

// Restore release signing and R8 mapping generation after Expo prebuild.
module.exports = (config) => {
  config = withGradleProperties(config, (config) => {
    const key = "android.enableMinifyInReleaseBuilds";
    const existing = config.modResults.find((entry) => entry.key === key);
    if (existing) existing.value = "true";
    else config.modResults.push({ type: "property", key, value: "true" });
    return config;
  });
  return withAppBuildGradle(config, (config) => {
    const gradle = config.modResults;
    const hook = 'apply from: rootProject.file("../scripts/sign-release.gradle")';
    if (!gradle.contents.includes(hook)) {
      gradle.contents += "\n" + hook + "\n";
    }
    return config;
  });
};
