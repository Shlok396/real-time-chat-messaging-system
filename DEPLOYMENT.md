# Deployment Guide: Netlify (Frontend) + Heroku (Backend)

## Prerequisites
- GitHub account (for repo)
- Netlify account (free tier)
- Heroku account (free tier)
- MongoDB Atlas account (free tier for database)

## Step 1: Push Code to GitHub

```powershell
cd "C:\Users\SHLOK MISHRA\OneDrive\Desktop\real-time-chat-messaging-system"
git init
git add .
git commit -m "Initial commit: real-time chat app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/real-time-chat-messaging-system.git
git push -u origin main
```

## Step 2: Setup MongoDB Atlas (Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create a cluster (M0 free tier)
4. Add your IP to Network Access
5. Create a database user (e.g., `chatuser` / `chatpass123`)
6. Get the connection string: `mongodb+srv://chatuser:chatpass123@cluster.mongodb.net/chatdb?retryWrites=true&w=majority`

## Step 3: Deploy Backend to Heroku

```powershell
# Install Heroku CLI if not done
winget install Heroku.HerokuCLI

# Login to Heroku
heroku login

# Create new Heroku app (from project root)
cd "C:\Users\SHLOK MISHRA\OneDrive\Desktop\real-time-chat-messaging-system"
heroku create your-chat-app-backend

# Set environment variables
heroku config:set MONGODB_URI="mongodb+srv://chatuser:chatpass123@cluster.mongodb.net/chatdb?retryWrites=true&w=majority"
heroku config:set CLIENT_URL="https://your-netlify-frontend-url.netlify.app"
heroku config:set NODE_ENV="production"

# Deploy (push main branch)
git push heroku main

# View logs
heroku logs --tail

# Get your Heroku URL (e.g., https://your-chat-app-backend.herokuapp.com)
heroku open
```

## Step 4: Deploy Frontend to Netlify

### Option A: Using Netlify CLI (Recommended)

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### Option B: Connect GitHub Repo (Easier for CI/CD)

1. Go to https://netlify.com
2. Click "New site from Git"
3. Connect your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy

Once deployed, Netlify will give you a URL like: `https://your-chat-app.netlify.app`

## Step 5: Update Configuration Files

After you have the Heroku URL (e.g., `https://your-chat-app-backend.herokuapp.com`), update:

### In `netlify.toml`:
```toml
[[redirects]]
from = "/api/*"
to = "https://your-chat-app-backend.herokuapp.com/api/:splat"
status = 200
```

### In Frontend Environment:
Set Netlify environment variables:
- `VITE_API_URL` = `https://your-chat-app-backend.herokuapp.com/api`
- `VITE_SOCKET_URL` = `https://your-chat-app-backend.herokuapp.com`

## Step 6: Update Backend CLIENT_URL

After Netlify deployment gives you a URL, update Heroku backend:

```powershell
heroku config:set CLIENT_URL="https://your-chat-app.netlify.app"
heroku restart
```

## Step 7: Test Live App

1. Open `https://your-chat-app.netlify.app`
2. Register users with email
3. Send real-time messages
4. Verify data persists in MongoDB Atlas

## Troubleshooting

### Backend not connecting:
- Check `heroku logs --tail` for errors
- Verify `MONGODB_URI` is correct
- Check CORS settings in `backend/server.js`
- Ensure Netlify redirects are configured

### WebSocket not working:
- Heroku uses `wss://` (WebSocket Secure)
- Frontend should use `https://` backend URL
- Check `SOCKET_URL` env var

### Build fails on Netlify:
- Check build logs in Netlify dashboard
- Ensure `package.json` has `build` script
- Verify all dependencies are installed

## Environment Variables Summary

**Backend (Heroku):**
- `MONGODB_URI` - MongoDB Atlas connection string
- `CLIENT_URL` - Netlify frontend URL
- `PORT` - Defaults to 5000 (Heroku assigns dynamically)
- `NODE_ENV` - production

**Frontend (Netlify):**
- `VITE_API_URL` - Backend API URL
- `VITE_SOCKET_URL` - Backend WebSocket URL

## Commands Reference

```powershell
# Heroku
heroku create your-app-name
heroku config:set KEY=value
heroku logs --tail
heroku restart
heroku open

# Netlify
netlify deploy --prod --dir=dist
netlify open
netlify env:list

# Git
git push heroku main
git push origin main
```
