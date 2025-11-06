# Disease Tracker Dashboard - Setup & Usage Guide

## ✅ Current Status

**The application is successfully running!**

- ✅ Backend Server: Running on http://localhost:5000
- ✅ Frontend App: Running on http://localhost:3000
- ✅ MongoDB: Connected successfully
- ✅ API Endpoints: All working correctly
- ✅ Data: Sample data loaded (CDC API unavailable, using fallback)

## 🎯 What's Working

### Backend Features
- Express server running successfully
- MongoDB connection established
- RESTful API endpoints operational
- Sample disease data generated (20 US states)
- Auto-refresh mechanism (every 6 hours)
- Error handling and fallback mechanisms

### Frontend Features
- React application compiled and running
- Interactive dashboard with statistics
- Google Maps integration (works with/without API key)
- Chart.js visualizations showing disease trends
- State-based filtering
- Responsive design
- Real-time data refresh

### API Endpoints Available
1. `GET /api/health` - Health check
2. `GET /api/cases` - Get all cases (with filtering)
3. `GET /api/stats` - Get overall statistics
4. `POST /api/refresh` - Refresh data

## 📊 Current Data

The system currently has:
- **Total Cases**: 121,999
- **Total Deaths**: 2,430
- **Total Recoveries**: 103,690
- **Active Cases**: 15,879
- **States Tracked**: 20 US states

## 🌐 Access the Application

1. **Open your browser** and navigate to:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api/health

2. **Click the browser preview button** in your IDE to open the dashboard

## 🔧 Optional: Add Google Maps API Key

To enable full Google Maps functionality:

1. Get an API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API

3. Add the key to `client/.env`:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
   ```

4. Restart the frontend server:
   ```bash
   cd client
   npm start
   ```

**Note**: The app works without a Google Maps API key but will show a watermark on the map.

## 🎨 Dashboard Features

### Statistics Cards
- Total Cases (with icon 📊)
- Deaths (with icon 💔)
- Recoveries (with icon 💚)
- Active Cases (with icon ⚡)

### Interactive Map
- Visual representation of disease hotspots
- Color-coded markers (red/orange/green based on case count)
- Click markers for detailed information
- Fallback visualization if no API key

### Bar Chart
- Top 15 states by case count
- Comparison of cases, deaths, and recoveries
- Interactive tooltips with formatted numbers

### Data Table
- Detailed tabular view of all data
- Sortable and scrollable
- Shows all states and their statistics

### Filters
- State dropdown for filtering
- Real-time data updates
- Manual refresh button

## 🔄 Managing the Application

### Stop the Servers
Press `Ctrl+C` in each terminal window running the servers

### Restart the Servers

**Backend:**
```bash
cd C:\Users\SAI\OneDrive\Desktop\new-folder-for-disease-tracker
npm start
```

**Frontend:**
```bash
cd C:\Users\SAI\OneDrive\Desktop\new-folder-for-disease-tracker\client
npm start
```

### View Logs
Check the terminal windows where the servers are running for real-time logs

## 🔍 Testing

A test script is included to verify API functionality:

```bash
node test-api.js
```

This will test all endpoints and display results.

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🛠️ Troubleshooting

### Port Already in Use
If you see "port already in use" errors:
- Backend: Change PORT in `.env` file
- Frontend: It will prompt you to use another port (usually 3001)

### MongoDB Connection Issues
The app will automatically use in-memory storage if MongoDB is unavailable. No action needed!

### CDC API Issues
The app includes fallback sample data if the CDC API is unavailable. The system is designed to work offline!

## 📈 Data Refresh

- **Automatic**: Data refreshes every 6 hours
- **Manual**: Click the "🔄 Refresh Data" button in the dashboard

## 🎉 Project Structure

```
disease-tracker-dashboard/
├── server.js              # Backend server
├── package.json           # Backend dependencies
├── .env                   # Backend configuration
├── test-api.js           # API testing script
└── client/               # React frontend
    ├── src/
    │   ├── App.js        # Main application
    │   └── components/   # React components
    ├── package.json      # Frontend dependencies
    └── .env              # Frontend configuration
```

## 🌟 Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Axios
- **Frontend**: React, Chart.js, Google Maps API
- **APIs**: CDC Disease Data API (with fallback)
- **Styling**: Custom CSS with modern design

## ✨ Next Steps

You can now:
1. View the dashboard in your browser
2. Explore different states using the filter
3. Click on map markers for details
4. Analyze trends in the chart
5. Refresh data to get latest information

Enjoy using the Disease Tracker Dashboard! 🦠📊
