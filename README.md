# Disease Tracker Dashboard - India COVID-19 Tracker

A comprehensive disease tracking dashboard that displays COVID-19 data for Indian states with special focus on Telangana, featuring interactive maps and charts.

## Features

- **Indian States Data**: COVID-19 case data for 20 Indian states including Telangana
- **Interactive Map**: Google Maps integration centered on India showing disease hotspots
- **Charts & Analytics**: Visual representation using Chart.js
- **Filtering**: Filter by state (Telangana, Maharashtra, Karnataka, etc.)
- **MongoDB Storage**: Persistent data storage
- **Auto-refresh**: Scheduled data updates every 6 hours
- **Telangana Focus**: Dedicated tracking for Telangana state

## Tech Stack

- **Backend**: Node.js, Express, MongoDB
- **Frontend**: React, Chart.js, Google Maps API
- **APIs**: CDC Disease Data API

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (or the app will use in-memory storage)
- Google Maps API Key (optional but recommended)

## Installation

1. **Install Backend Dependencies**:
   ```bash
   npm install
   ```

2. **Install Frontend Dependencies**:
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Configure Environment Variables**:
   Edit `.env` file and add your Google Maps API key:
   ```
   GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

## Running the Application

### Start Backend Server:
```bash
npm start
```
The backend will run on http://localhost:5000

### Start Frontend (in a new terminal):
```bash
cd client
npm start
```
The frontend will run on http://localhost:3000

## Usage

1. The dashboard will automatically load disease data
2. View statistics in the summary cards at the top
3. Explore the interactive Google Map with disease markers
4. Analyze trends using the bar chart
5. Filter data by state using the dropdown
6. Refresh data manually using the Refresh Data button

## API Endpoints

- `GET /api/cases` - Get all disease cases (supports filtering)
- `GET /api/stats` - Get overall statistics
- `POST /api/refresh` - Manually refresh data from CDC
- `GET /api/health` - Health check endpoint

## Notes

- If MongoDB is not available, the app will use in-memory storage
- If CDC API is unavailable, the app will use sample data
- The app works without a Google Maps API key but the map will show a watermark

## License

MIT
