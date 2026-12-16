const { withAppBuildGradle } = require("expo/config-plugins");

// android/ is generated and ignored by Git. Restore signing after Expo prebuild.
module.exports = (config) =>
  withAppBuildGradle(config, (config) => {
    const gradle = config.modResults;
    const hook = 'apply from: rootProject.file("../scripts/sign-release.gradle")';
    if (!gradle.contents.includes(hook)) {
      gradle.contents += "\n" + hook + "\n";
    }
    return config;
  });
