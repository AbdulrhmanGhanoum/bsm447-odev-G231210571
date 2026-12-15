# Söz Defteri (Quote Notebook) — BSM447 Mobile Application Development

A mobile application built with React Native and Expo that fetches quotes from the DummyJSON Quotes API, supports real-time search, A–Z / Z–A sorting, author-based filtering, a random Quote of the Day card, and persistent local bookmarking.

## Project Information

- **Student Name:** Abdulrhman Ghanoum
- **Student ID:** G231210571
- **Topic:** K30 — Söz Defteri (Quote Notebook)
- **Variant:** d. Quotes 91–120 (`https://dummyjson.com/quotes?limit=30&skip=90`)
- **Extra Rule:** 2. A–Z / Z–A Sorting
- **Local Persistence:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## Features

- **List Screen:** Fetches quotes 91–120 live from the DummyJSON API using `FlatList`, with case-insensitive search (by quote text or author), `A → Z` / `Z → A` alphabetical sorting, author filtering via horizontal chips or tapping an author's name directly on a card, and a random **Quote of the Day** highlight card on launch.
- **Detail Screen:** Displays the full selected quote, a **Save / Remove** toggle button, and other quotes by the same author from the dataset.
- **Saved Screen:** Lists bookmarked quotes stored persistently on the device via `AsyncStorage`, preserving saved items after closing and reopening the app.

## Screenshots

| List | Detail | Saved |
| :---: | :---: | :---: |
| <img src="./screenshots/List.jpeg" width="240" alt="List Screen" /> | <img src="./screenshots/Detail.jpeg" width="240" alt="Detail Screen" /> | <img src="./screenshots/Saved.jpeg" width="240" alt="Saved Screen" /> |

## Links

- **Android APK:** [Download APK](https://drive.google.com/file/d/1XFiPD73JZZnwx1ba5PREzr4IyTsiW_KC/view?usp=drivesdk)
- **Demo Video (≤ 1 min):** [Watch Screen Recording](https://drive.google.com/file/d/1CckxraDFAFgaeG_QbJ0S9smL_Mj1oLNS/view?usp=drivesdk)
- **Google Drive Folder (APK & Video):** [Open Shared Folder](https://drive.google.com/drive/folders/1NuenQrpXfGbpVPZAsto-v_tBxFtHulfK)

## Installation & Running Locally

```bash
npm install
npx expo start
```