const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;


let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];




app.use(express.json());


app.use(express.urlencoded({ extended: true }));


app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});


app.use((req, res, next) => {
  res.setHeader('X-API-Version', '1.0');
  res.setHeader('X-Powered-By', 'Express.js');
  next();
});


const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message
  });
};




app.get('/api/users', (req, res) => {
  res.status(200).json({
    success: true,
    data: users,
    count: users.length
  });
});


app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: user
  });
});


app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required',
      required_fields: ['name', 'email']
    });
  }
  
 
  if (users.some(u => u.email === email)) {
    return res.status(400).json({
      success: false,
      message: 'Email already exists'
    });
  }
  
 
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    email
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});


app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  const { name, email } = req.body;
  
 
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }
  
 
  if (users.some(u => u.email === email && u.id !== user.id)) {
    return res.status(400).json({
      success: false,
      message: 'Email already exists'
    });
  }
  

  user.name = name;
  user.email = email;
  
  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: user
  });
});

app.delete('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  

  users = users.filter(u => u.id !== parseInt(req.params.id));
  
  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: user
  });
});


app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});


app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Express REST API',
    endpoints: {
      health: 'GET /api/health',
      users: {
        getAll: 'GET /api/users',
        getById: 'GET /api/users/:id',
        create: 'POST /api/users',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id'
      }
    }
  });
});


app.get('/api/guide', async (req, res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/guide/');
    res.status(200).json({
      success: true,
      data: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching guide',
      error: error.message
    });
  }
});


app.get('/api/posts', async (req, res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/');
    res.status(200).json({
      success: true,
      count: response.data.length,
      data: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message
    });
  }
});


app.get('/api/get', async (req, res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/');
    res.status(200).json({
      success: true,
      data: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching data',
      error: error.message
    });
  }
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.path
  });
});

// Error handling middleware
app.use(errorHandler);



app.listen(PORT, () => {
  console.log(`
  ========================================
  🚀 Express REST API Server Running!
  ========================================
  
  Server is listening on: http://localhost:${PORT}
  
  Available Endpoints:
  
  GET    /api/health              - Health check
  GET    /api/users               - Get all users
  GET    /api/users/:id           - Get user by ID
  POST   /api/users               - Create new user
  PUT    /api/users/:id           - Update user
  DELETE /api/users/:id           - Delete user
  
  ========================================
  `);
});

module.exports = app;
