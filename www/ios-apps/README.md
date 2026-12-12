# Original iOS sample apps

These two small SwiftUI examples are original starter projects: Tap Counter and Focus Timer. Each folder contains an `App.swift` source file, an `Info.plist`, and an `install-manifest.plist` template. They do not include an IPA and are not installable as-is.

The files in this directory are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). This applies only to `www/ios-apps/`; the rest of Starbound Arcade remains under the project license.

## Build and install

1. On a Mac with Xcode, create an iOS App project for the chosen sample and add its `App.swift` source. Use the matching `Info.plist` as a starting point.
2. Set a unique bundle identifier that belongs to your Apple developer team. Update `CFBundleIdentifier` in `Info.plist` and `bundle-identifier` in `install-manifest.plist` to the same value.
3. Archive and export the app in Xcode using your own valid signing identity and provisioning profile.
4. Host the exported, signed `.ipa` at the production URL already shown in its manifest (`https://www.starboundarcade.com/ios-apps/<app>/<AppName>.ipa`), or change the manifest to the exact public HTTPS IPA URL you use. Publish the completed manifest at its matching `https://www.starboundarcade.com/ios-apps/<app>/install-manifest.plist` path.
5. Only after both files are live and verified, an install link has this form (URL-encode the manifest URL):

   ```text
   itms-services://?action=download-manifest&url=https%3A%2F%2Fwww.starboundarcade.com%2Fios-apps%2Ftap-counter%2Finstall-manifest.plist
   ```

The website intentionally does not expose an install link until real signed IPAs are available. An unsigned, placeholder, or third-party IPA must not be presented as an installable download. Apple signing, device eligibility, hosting, and distribution requirements still apply.

## Build a test IPA from Windows

This repository includes a manual GitHub Actions workflow at [`../../.github/workflows/build-test-ipa.yml`](../../.github/workflows/build-test-ipa.yml). It uses a temporary macOS runner with Xcode to compile either sample above and packages the app as an **unsigned test IPA**. The workflow only uploads a short-lived build artifact; it does not publish files to the website.

1. Commit and push the workflow and Swift source to GitHub.
2. In the repository on GitHub, open **Actions → Build test IPA → Run workflow**.
3. Choose `tap-counter` or `focus-timer`, enter an app name, and set a unique reverse-DNS bundle ID.
4. When the run succeeds, download the artifact from its run page. It expires after 7 days.

The IPA is unsigned and intended only as a build artifact. It will not install directly on an iPhone. To test on a device, sign it with your own development provisioning profile using Xcode on a Mac or a trusted sideloading tool. Do not add signing certificates, Apple ID passwords, or provisioning profiles to this repository. No App Store, TestFlight, website, or production publishing step is included.

The workflow currently builds the two SwiftUI sample folders in `www/ios-apps/`. To build another app, add its Swift sources and Info.plist there, then add its folder to the workflow's sample choices.
