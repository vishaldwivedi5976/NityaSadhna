const {
  withAndroidStyles,
  withAppBuildGradle,
  withGradleProperties,
} = require("expo/config-plugins");

// Keep generated Android projects in sync with the release configuration.
module.exports = (config) => {
  config = withAndroidStyles(config, (config) => {
    const theme = config.modResults.resources.style.find(
      (style) => style.$.name === "AppTheme",
    );
    // The maroon safe area behind the status bar provides the background.
    theme.item = (theme.item || []).filter(
      (item) => !["android:statusBarColor", "android:windowLightStatusBar"].includes(item.$.name),
    );
    theme.item.push({ $: { name: "android:windowLightStatusBar" }, _: "false" });
    return config;
  });
  config = withGradleProperties(config, (config) => {
    for (const key of [
      "android.enableMinifyInReleaseBuilds",
      "android.enableShrinkResourcesInReleaseBuilds",
    ]) {
      const existing = config.modResults.find((entry) => entry.key === key);
      if (existing) existing.value = "true";
      else config.modResults.push({ type: "property", key, value: "true" });
    }
    return config;
  });
  return withAppBuildGradle(config, (config) => {
    const gradle = config.modResults;
    gradle.contents = gradle.contents.replace(
      "proguard-android.txt",
      "proguard-android-optimize.txt",
    );
    const hook = 'apply from: rootProject.file("../scripts/sign-release.gradle")';
    if (!gradle.contents.includes(hook)) {
      gradle.contents += "\n" + hook + "\n";
    }
    return config;
  });
};
