const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');
const cron = require('node-cron');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/disease-tracker', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.log('MongoDB Connection Failed:', error.message);
    console.log('Running without database - using in-memory storage');
  }
};

connectDB();

// Disease Case Schema
const caseSchema = new mongoose.Schema({
  state: String,
  casesReported: Number,
  deaths: Number,
  recoveries: Number,
  date: Date,
  latitude: Number,
  longitude: Number,
  createdAt: { type: Date, default: Date.now }
});

const Case = mongoose.model('Case', caseSchema);

// In-memory storage fallback
let inMemoryData = [];

// State coordinates for mapping (Indian States)
const stateCoordinates = {
  'Telangana': { lat: 17.1232, lng: 79.2088 },
  'Maharashtra': { lat: 19.7515, lng: 75.7139 },
  'Karnataka': { lat: 15.3173, lng: 75.7139 },
  'Andhra Pradesh': { lat: 15.9129, lng: 79.7400 },
  'Tamil Nadu': { lat: 11.1271, lng: 78.6569 },
  'Kerala': { lat: 10.8505, lng: 76.2711 },
  'Delhi': { lat: 28.7041, lng: 77.1025 },
  'Uttar Pradesh': { lat: 26.8467, lng: 80.9462 },
  'West Bengal': { lat: 22.9868, lng: 87.8550 },
  'Gujarat': { lat: 22.2587, lng: 71.1924 },
  'Rajasthan': { lat: 27.0238, lng: 74.2179 },
  'Madhya Pradesh': { lat: 22.9734, lng: 78.6569 },
  'Punjab': { lat: 31.1471, lng: 75.3412 },
  'Haryana': { lat: 29.0588, lng: 76.0856 },
  'Bihar': { lat: 25.0961, lng: 85.3131 },
  'Odisha': { lat: 20.9517, lng: 85.0985 },
  'Jharkhand': { lat: 23.6102, lng: 85.2799 },
  'Assam': { lat: 26.2006, lng: 92.9376 },
  'Chhattisgarh': { lat: 21.2787, lng: 81.8661 },
  'Goa': { lat: 15.2993, lng: 74.1240 }
};

// Generate sample data with realistic COVID numbers for Indian states
const generateSampleData = () => {
  // Realistic COVID data for Indian states (based on actual patterns)
  const stateData = {
    'Telangana': { cases: 812579, deaths: 4111, recoveries: 808150 },
    'Maharashtra': { cases: 8186126, deaths: 148465, recoveries: 8035250 },
    'Karnataka': { cases: 4005119, deaths: 40230, recoveries: 3963450 },
    'Andhra Pradesh': { cases: 2340672, deaths: 14733, recoveries: 2325550 },
    'Tamil Nadu': { cases: 3564558, deaths: 38049, recoveries: 3525100 },
    'Kerala': { cases: 6742257, deaths: 70819, recoveries: 6669800 },
    'Delhi': { cases: 2046809, deaths: 26578, recoveries: 2019050 },
    'Uttar Pradesh': { cases: 2101979, deaths: 23600, recoveries: 2077200 },
    'West Bengal': { cases: 2149964, deaths: 21365, recoveries: 2127400 },
    'Gujarat': { cases: 1296869, deaths: 11019, recoveries: 1285100 },
    'Rajasthan': { cases: 1295036, deaths: 9654, recoveries: 1284850 },
    'Madhya Pradesh': { cases: 1064455, deaths: 10774, recoveries: 1053200 },
    'Punjab': { cases: 789315, deaths: 18111, recoveries: 770800 },
    'Haryana': { cases: 1015429, deaths: 10758, recoveries: 1004200 },
    'Bihar': { cases: 855258, deaths: 12313, recoveries: 842500 },
    'Odisha': { cases: 1334916, deaths: 9220, recoveries: 1325150 },
    'Jharkhand': { cases: 432972, deaths: 5331, recoveries: 427400 },
    'Assam': { cases: 745983, deaths: 6888, recoveries: 738600 },
    'Chhattisgarh': { cases: 1185599, deaths: 14233, recoveries: 1170900 },
    'Goa': { cases: 252225, deaths: 3893, recoveries: 248100 }
  };
  
  const sampleData = [];
  
  Object.keys(stateCoordinates).forEach(state => {
    const coords = stateCoordinates[state];
    const data = stateData[state];
    
    sampleData.push({
      state: state,
      casesReported: data.cases,
      deaths: data.deaths,
      recoveries: data.recoveries,
      date: new Date(),
      latitude: coords.lat,
      longitude: coords.lng,
      createdAt: new Date()
    });
  });
  
  return sampleData;
};

// Fetch data from CDC API
const fetchCDCData = async () => {
  try {
    console.log('Fetching data from CDC API...');
    const response = await axios.get(process.env.CDC_API_URL, {
      params: {
        '$limit': 100
      },
      timeout: 10000
    });
    
    if (response.data && response.data.length > 0) {
      console.log(`Fetched ${response.data.length} records from CDC API`);
      
      const formattedData = response.data.map(item => {
        const state = item.state || item.jurisdiction || 'Unknown';
        const coords = stateCoordinates[state] || { lat: 39.8283, lng: -98.5795 };
        
        return {
          state: state,
          casesReported: parseInt(item.tot_cases || item.new_case || 0),
          deaths: parseInt(item.tot_death || item.new_death || 0),
          recoveries: parseInt(item.tot_cases || 0) - parseInt(item.tot_death || 0),
          date: item.submission_date || new Date(),
          latitude: coords.lat,
          longitude: coords.lng,
          createdAt: new Date()
        };
      });
      
      // Store in database or memory
      if (mongoose.connection.readyState === 1) {
        await Case.deleteMany({});
        await Case.insertMany(formattedData);
        console.log('Data saved to MongoDB');
      } else {
        inMemoryData = formattedData;
        console.log('Data saved to in-memory storage');
      }
      
      return formattedData;
    }
  } catch (error) {
    console.log('CDC API Error:', error.message);
    console.log('Using sample data instead');
    
    // Generate and save sample data
    const sampleData = generateSampleData();
    
    if (mongoose.connection.readyState === 1) {
      await Case.deleteMany({});
      await Case.insertMany(sampleData);
    } else {
      inMemoryData = sampleData;
    }
    
    return sampleData;
  }
};

// Initial data fetch
fetchCDCData();

// Schedule data refresh every 6 hours
cron.schedule('0 */6 * * *', () => {
  console.log('Refreshing disease data...');
  fetchCDCData();
});

// Routes

// Get all cases
app.get('/api/cases', async (req, res) => {
  try {
    const { startDate, endDate, state } = req.query;
    
    let query = {};
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    if (state) {
      query.state = new RegExp(state, 'i');
    }
    
    let cases;
    if (mongoose.connection.readyState === 1) {
      cases = await Case.find(query).sort({ date: -1 });
    } else {
      cases = inMemoryData.filter(item => {
        if (state && !item.state.toLowerCase().includes(state.toLowerCase())) {
          return false;
        }
        if (startDate && new Date(item.date) < new Date(startDate)) {
          return false;
        }
        if (endDate && new Date(item.date) > new Date(endDate)) {
          return false;
        }
        return true;
      });
    }
    
    res.json(cases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    let cases;
    if (mongoose.connection.readyState === 1) {
      cases = await Case.find();
    } else {
      cases = inMemoryData;
    }
    
    const totalCases = cases.reduce((sum, c) => sum + (c.casesReported || 0), 0);
    const totalDeaths = cases.reduce((sum, c) => sum + (c.deaths || 0), 0);
    const totalRecoveries = cases.reduce((sum, c) => sum + (c.recoveries || 0), 0);
    
    res.json({
      totalCases,
      totalDeaths,
      totalRecoveries,
      activeCases: totalCases - totalDeaths - totalRecoveries,
      totalStates: cases.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Refresh data manually
app.post('/api/refresh', async (req, res) => {
  try {
    await fetchCDCData();
    res.json({ message: 'Data refreshed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    dataSource: mongoose.connection.readyState === 1 ? 'MongoDB' : 'In-Memory'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
