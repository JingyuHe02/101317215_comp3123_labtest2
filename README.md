# 101317215_comp3123_labtest2 – Weather App

Simple React weather application for **COMP 3123 Lab Test 2**.

## Features

- Search for any city and display current weather.
- Uses **OpenWeatherMap Current Weather API**.
- Shows:
  - City and country
  - Temperature (°C) and "feels like"
  - Min / Max temperature
  - Humidity
  - Pressure
  - Wind speed
  - Weather description and icon
- Built with React function components, props, state and hooks.

## Tech stack

- React 18
- `fetch` for API calls
- CSS for styling

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/101317215_comp3123_labtest2.git
   cd 101317215_comp3123_labtest2
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```text
   REACT_APP_WEATHER_API_KEY=your_real_openweathermap_api_key
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open http://localhost:3000 in your browser.

## API

- Base URL:

  ```text
  https://api.openweathermap.org/data/2.5/weather
  ```

- Example request for Toronto (used in Postman):

  ```text
  https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid={{API_KEY}}&units=metric
  ```

## Postman

1. Create a new **GET** request.
2. URL: `https://api.openweathermap.org/data/2.5/weather`.
3. Set **Query Params**:
   - `q` = `Toronto` (or any city)
   - `appid` = your API key
   - `units` = `metric`
4. Click **Send** and take a screenshot of the JSON response for submission.

## Hosting (Vercel example)

1. Push this project to GitHub.
2. Go to https://vercel.com and import the GitHub repository.
3. In project settings, add environment variable:

   - Key: `REACT_APP_WEATHER_API_KEY`
   - Value: your API key

4. Deploy the project and copy the live URL for your report.

## Screenshots

Add screenshots of:

- The main weather screen.
- A search for a different city.
- The Postman response.

  ## Vercel
  https://vercel.com/jingyuhe02s-projects/101317215-comp3123-labtest2/5uHgApPVtX8ncq9kiNudjZo1H8P3

