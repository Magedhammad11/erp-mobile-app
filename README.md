# Enterprise System · Mobile App

The mobile part of my graduation project (Computer Engineering, Modern Academy for Engineering and Technology, 2026).
It is a React Native app built with Expo that talks to the PHP / MySQL API of the
[Enterprise Management System](https://github.com/Magedhammad11/enterprise-management-system) web platform.

<p>
  <img src="docs/screenshots/home.jpg" width="180" alt="Home screen">
  <img src="docs/screenshots/food.jpg" width="180" alt="Food menu">
  <img src="docs/screenshots/industrial.jpg" width="180" alt="Industrial products">
  <img src="docs/screenshots/educational.jpg" width="180" alt="Graduation projects">
  <img src="docs/screenshots/order-history.jpg" width="180" alt="Order history">
</p>

## Features

- **Login** against the web system's `login.php` endpoint, plus a sign-up form with input validation.
- **Home** with cards for the three sections and a dark mode switch (React context).
- **Food** and **Industrial** - product lists loaded from the API, with search by name or category.
- **Educational** - graduation projects filtered by department and searched by title, student or supervisor;
  attached files open in the in-app browser.
- **Cart** shared by both shops: quantities, total in EGP, then a delivery address form to place the order.
- **Profile** with account details and an order history tab.

## Tech

React Native 0.81 · Expo SDK 54 · Expo Router (file-based navigation) · TypeScript · React hooks and context · Fetch API

## Run it

You need Node.js and the [Expo Go](https://expo.dev/go) app on your phone (or an Android emulator).

```bash
npm install
cp .env.example .env    # then set EXPO_PUBLIC_API_URL to your API address
npx expo start
```

Scan the QR code with Expo Go. The app needs the web system's API running
(see [enterprise-management-system](https://github.com/Magedhammad11/enterprise-management-system)); on a real phone,
use your computer's LAN IP address in `EXPO_PUBLIC_API_URL`, not `localhost`.

## Project layout

```
app/(tabs)/   screens: index (login), register, home, food, industrial, educational, cart, profile, theme
components/   shared UI pieces from the Expo template
assets/       app icon and splash images
```

## License

© 2026 Maged Magdi Hammad. All rights reserved. Published for viewing and evaluation only - see [LICENSE](LICENSE).
