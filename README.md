# Prospera Solid Minerals Ltd website

    npm install
    npm run dev      # work on it locally
    npm run build    # make the live files in dist/

Company details, services and minerals are all in `src/company.js`.

To deploy on Vercel or Netlify: import the repository, build command `npm run build`, output folder `dist`.

# Android app

A small Kotlin app in `android/`. Open that folder in Android Studio and press Run.

- All the text is in `android/app/src/main/res/values/strings.xml`. The app does not read `src/company.js`, so change both.
- For Google Play: raise `versionCode` in `android/app/build.gradle.kts`, then run `android/make-aab.ps1`. Store images are in `store/`.
- Back up the signing key and its password outside this folder. Never commit them.
