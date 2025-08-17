const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Test data - using unique values to avoid conflicts
const testUser = {
  username: `testuser_${Date.now()}`,
  email: `test_${Date.now()}@example.com`,
  password: 'password123'
};

let authToken = '';
let taskId = '';

// Helper function to make authenticated requests
const makeAuthRequest = (method, url, data = null) => {
  const config = {
    method,
    url: `${BASE_URL}${url}`,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    }
  };
  
  if (data) {
    config.data = data;
  }
  
  return axios(config);
};

// Test functions
const testHealthCheck = async () => {
  try {
    console.log('🔍 Testing Health Check...');
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check:', response.data.message);
    return true;
  } catch (error) {
    console.log('❌ Health Check failed:', error.response?.data?.message || error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('   💡 Make sure the server is running on port 3001');
    }
    return false;
  }
};

const testUserSignup = async () => {
  try {
    console.log('🔍 Testing User Signup...');
    const response = await axios.post(`${BASE_URL}/auth/signup`, testUser);
    console.log('✅ User Signup:', response.data.message);
    authToken = response.data.data.token;
    return true;
  } catch (error) {
    console.log('❌ User Signup failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testUserLogin = async () => {
  try {
    console.log('🔍 Testing User Login...');
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ User Login:', response.data.message);
    authToken = response.data.data.token;
    return true;
  } catch (error) {
    console.log('❌ User Login failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testCreateTask = async () => {
  try {
    console.log('🔍 Testing Task Creation...');
    const response = await makeAuthRequest('POST', '/tasks', {
      title: 'Test task for API testing'
    });
    console.log('✅ Task Created:', response.data.message);
    taskId = response.data.data.task._id;
    return true;
  } catch (error) {
    console.log('❌ Task Creation failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testGetTasks = async () => {
  try {
    console.log('🔍 Testing Get Tasks...');
    const response = await makeAuthRequest('GET', '/tasks');
    console.log('✅ Tasks Retrieved:', response.data.data.tasks.length, 'tasks found');
    return true;
  } catch (error) {
    console.log('❌ Get Tasks failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testGetTaskById = async () => {
  try {
    console.log('🔍 Testing Get Task by ID...');
    const response = await makeAuthRequest('GET', `/tasks/${taskId}`);
    console.log('✅ Task Retrieved:', response.data.data.task.title);
    return true;
  } catch (error) {
    console.log('❌ Get Task by ID failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testUpdateTask = async () => {
  try {
    console.log('🔍 Testing Task Update...');
    const response = await makeAuthRequest('PUT', `/tasks/${taskId}`, {
      title: 'Updated test task',
      completed: true
    });
    console.log('✅ Task Updated:', response.data.message);
    return true;
  } catch (error) {
    console.log('❌ Task Update failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testDeleteTask = async () => {
  try {
    console.log('🔍 Testing Task Deletion...');
    const response = await makeAuthRequest('DELETE', `/tasks/${taskId}`);
    console.log('✅ Task Deleted:', response.data.message);
    return true;
  } catch (error) {
    console.log('❌ Task Deletion failed:', error.response?.data?.message || error.message);
    return false;
  }
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting API Tests...\n');
  
  const tests = [
    { name: 'Health Check', fn: testHealthCheck },
    { name: 'User Signup', fn: testUserSignup },
    { name: 'User Login', fn: testUserLogin },
    { name: 'Create Task', fn: testCreateTask },
    { name: 'Get Tasks', fn: testGetTasks },
    { name: 'Get Task by ID', fn: testGetTaskById },
    { name: 'Update Task', fn: testUpdateTask },
    { name: 'Delete Task', fn: testDeleteTask }
  ];
  
  let passedTests = 0;
  let totalTests = tests.length;
  
  for (const test of tests) {
    console.log(`\n--- ${test.name} ---`);
    const result = await test.fn();
    if (result) passedTests++;
    
    // Small delay between tests
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n' + '='.repeat(50));
  console.log(`📊 Test Results: ${passedTests}/${totalTests} tests passed`);
  
  if (passedTests === totalTests) {
    console.log('🎉 All tests passed! API is working correctly.');
  } else {
    console.log('⚠️  Some tests failed. Please check the API implementation.');
  }
  console.log('='.repeat(50));
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  runTests,
  testHealthCheck,
  testUserSignup,
  testUserLogin,
  testCreateTask,
  testGetTasks,
  testGetTaskById,
  testUpdateTask,
  testDeleteTask
};
