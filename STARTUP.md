# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Start MongoDB
Make sure MongoDB is running on your system:
- **Windows**: Start MongoDB service or run `mongod`
- **Mac/Linux**: `sudo systemctl start mongod` or `brew services start mongodb-community`

### 2. Start the Server
```bash
# Development mode (auto-restart on changes)
npm run dev

# OR Production mode
npm start
```

### 3. Test the API
```bash
# Test all endpoints
node test-api.js

# OR test individual endpoints with cURL/Postman
```

## 🔧 Quick Test Commands

### Health Check
```bash
curl http://localhost:4000/api/health
```

### User Signup
```bash
curl -X POST http://localhost:4000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### User Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 📱 API Endpoints

- **Health**: `GET /api/health`
- **Signup**: `POST /api/auth/signup`
- **Login**: `POST /api/auth/login`
- **Tasks**: `GET/POST /api/tasks`
- **Task by ID**: `GET/PUT/DELETE /api/tasks/:id`

## ⚠️ Troubleshooting

1. **Port already in use**: Change PORT in `.env` file
2. **MongoDB connection failed**: Check if MongoDB is running
3. **Dependencies missing**: Run `npm install`

## 🎯 Next Steps

1. Test all endpoints
2. Customize validation rules
3. Add more features
4. Deploy to production
