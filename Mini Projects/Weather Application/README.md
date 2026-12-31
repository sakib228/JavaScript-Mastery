# Weather Application

## Project Overview

A small, responsive app that shows the current weather of a city using the OpenWeatherMap API.

## Features

- Search by city name (button or Enter key)
- City, country, temperature, condition, description and icon
- Feels-like temperature, humidity and wind speed
- Loading state
- Friendly messages for empty input, unknown city, API and network errors
- Mobile, tablet and desktop layout

## Technologies Used

HTML5, CSS3, JavaScript (ES6+), Fetch API, async/await, OpenWeatherMap API

## API Setup Instructions

1. Create a free account at https://openweathermap.org/
2. Open the **API keys** page: https://home.openweathermap.org/api_keys
3. Copy your key.
4. In `script.js`, replace `YOUR_API_KEY` with your key.

This app uses the Current Weather endpoint (`/data/2.5/weather`), not One Call.
A new key may take a while to start working.

> **Warning:** anyone can read a key written in frontend JavaScript. Do not commit
> your real key to a public repository. Put `YOUR_API_KEY` back before you push.
> A real product would keep the key on a server.

## How to Run

Open `index.html` in a browser. An internet connection is required.

## Screenshots

Add your screenshots to a `screenshots` folder, then remove the comment marks below.

<!--
![Weather result](screenshots/result.png)
![Error message](screenshots/error.png)
-->

## Learning Outcomes

- Calling an API with `fetch()` and `async/await`
- Using `try`, `catch` and `finally`
- Checking `response.ok` for HTTP errors
- Showing JSON data on a page with the DOM

## Author

Md. Sakib Hossain
