const axios = require('axios');

const testAPI = async () => {
  try {
    console.log('Testing Disease Tracker API...\n');
    
    // Test health endpoint
    console.log('1. Testing Health Endpoint:');
    const healthRes = await axios.get('http://localhost:5000/api/health');
    console.log('   Status:', healthRes.data);
    
    // Test stats endpoint
    console.log('\n2. Testing Stats Endpoint:');
    const statsRes = await axios.get('http://localhost:5000/api/stats');
    console.log('   Total Cases:', statsRes.data.totalCases);
    console.log('   Total Deaths:', statsRes.data.totalDeaths);
    console.log('   Total Recoveries:', statsRes.data.totalRecoveries);
    console.log('   Active Cases:', statsRes.data.activeCases);
    
    // Test cases endpoint
    console.log('\n3. Testing Cases Endpoint:');
    const casesRes = await axios.get('http://localhost:5000/api/cases');
    console.log('   Number of records:', casesRes.data.length);
    console.log('   Sample data:');
    console.log('   -', casesRes.data[0].state, ':', casesRes.data[0].casesReported, 'cases');
    
    console.log('\n✅ All API tests passed successfully!');
  } catch (error) {
    console.error('❌ API Test Failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
};

testAPI();
