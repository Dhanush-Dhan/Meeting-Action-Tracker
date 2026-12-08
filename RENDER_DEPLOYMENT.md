# Deploying to Render + Vercel

## Backend Deployment (Render)

### Prerequisites
- GitHub account with repo pushed
- Render account (render.com)

### Step 1: Create Backend on Render

1. Go to **render.com** and sign in
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Select the repository where you pushed the code

### Step 2: Configure Backend Service

**Service Details:**
- **Name**: `mat-backend` (or your choice)
- **Environment**: `Python 3`
- **Region**: Choose closest to you

**Build & Deploy:**
- **Build Command**: 
  ```
  pip install -r requirements.txt
  ```
  
- **Start Command**: 
  ```
  uvicorn main:app --host 0.0.0.0 --port $PORT
  ```

**Root Directory**: Leave blank (or `.` if monorepo)

### Step 3: Set Environment Variables

Click **Environment** in left sidebar:

| Key | Value |
|-----|-------|
| `FRONTEND_URL` | `https://YOUR-VERCEL-DOMAIN.vercel.app` |

(Set this after deploying frontend, or leave empty for now)

### Step 4: Deploy

1. Click **Create Web Service**
2. Wait for build to complete (3-5 minutes)
3. ✅ You'll see a URL like `https://mat-backend.onrender.com`

**Copy this URL - you'll need it for frontend!**

### Troubleshooting Render Deploy

**Problem: `Failed building wheel for pydantic-core`**
- ✅ Already fixed! Using Python 3.11 and compatible Pydantic
- Render backend uses `runtime.txt` to specify Python 3.11.11

**Problem: Backend builds but won't start**
- Check logs in Render dashboard
- Verify Start Command has `--host 0.0.0.0`
- Ensure requirements.txt installs successfully

**Problem: CORS errors from frontend**
- Update `FRONTEND_URL` environment variable
- Restart the service after updating env var

---

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (vercel.com)
- GitHub repository
- Render backend URL (from above)

### Step 1: Deploy Frontend to Vercel

1. Go to **vercel.com** and sign in with GitHub
2. Click **New Project**
3. Select your GitHub repository
4. Click **Import**

### Step 2: Configure Project

**Project Name**: `mat-frontend` (or your choice)

**Framework Preset**: Select **Other** (Vite auto-detected)

**Root Directory**: Change to `frontend`

### Step 3: Environment Variables

Before deploying, add environment variable:

| Key | Value |
|-----|-------|
| `VITE_API_BASE_URL` | `https://mat-backend.onrender.com` |

(Use the Render URL you got from previous step)

### Step 4: Deploy

1. Click **Deploy**
2. Wait for build to complete (1-2 minutes)
3. ✅ You'll see a URL like `https://mat-frontend.vercel.app`

---

## Final Steps

### 1. Update Backend CORS (if needed)

Go back to **Render** backend service:
1. Click **Environment**
2. Update `FRONTEND_URL` to your Vercel URL: `https://mat-frontend.vercel.app`
3. Click **Save**
4. Service auto-restarts (wait 1-2 minutes)

### 2. Test Live Deployment

**Browser 1:**
1. Open `https://mat-frontend.vercel.app`
2. Enter name: **Sheba**
3. Create meeting on 2026-09-10
4. Add attendees and tasks

**Browser 2 (private/incognito):**
1. Open same URL
2. Enter name: **Rahul**
3. See meeting created by Sheba
4. Test drag-drop to update task

✅ **If this works, your deployment is successful!**

---

## Important Notes

### 🔄 Render Free Tier Behavior
- Services sleep after 15 minutes of inactivity
- First request wakes them up (takes 30 seconds)
- Data is IN-MEMORY and **lost on restart**
- Perfect for demos, not for production

### 🌐 URLs After Deployment
```
Frontend: https://mat-frontend.vercel.app
Backend:  https://mat-backend.onrender.com
API Docs: https://mat-backend.onrender.com/docs
```

### 📝 Custom Domain (Optional)

**Vercel:**
- In Settings → Domains
- Add your custom domain
- Follow DNS instructions

**Render:**
- In Settings → Custom Domain
- Add your custom domain
- Follow DNS instructions

---

## Troubleshooting Live Deployment

### "Cannot fetch from API"
1. Check Backend URL is correct in `.env`
2. Verify backend is running (visit `/api/health`)
3. Check CORS settings in backend `main.py`

### "502 Bad Gateway"
1. Backend might be asleep (wait 30 seconds)
2. Check backend logs in Render dashboard
3. Verify Start Command is correct

### "Data not syncing between browsers"
1. Refresh page (not live sync, requires refresh)
2. Check both browsers are on same backend URL
3. Verify backend is running

### Build failed on Render
1. Check build logs for errors
2. Ensure `runtime.txt` has Python 3.11
3. Verify `requirements.txt` has compatible versions

---

## Monitoring & Logs

### Render (Backend)
- Dashboard shows real-time logs
- Click service name → scroll down for logs
- Check for errors during startup

### Vercel (Frontend)
- Dashboard shows build logs
- Click deployment → scroll for logs
- Deployments tab shows history

---

## Redeploying After Changes

### For Backend Changes:
1. Push to GitHub
2. Render auto-detects and redeploys
3. Wait 2-3 minutes for build

### For Frontend Changes:
1. Push to GitHub
2. Vercel auto-detects and redeploys
3. Wait 1-2 minutes for build

Both platforms support automatic deployments on push!

---

## Cost

### Render Free Tier
- ✅ 1 Web Service for free
- ✅ 1GB RAM
- ✅ Shared CPU
- ⚠️ Sleeps after 15 min idle
- **$7/month for always-on** (optional)

### Vercel Free Tier
- ✅ Unlimited deployments
- ✅ Fast CDN
- ✅ Serverless functions
- ✅ 1 Pro Feature seat
- **Always free for static sites**

---

## Success Checklist

- [ ] Backend deployed to Render (service running)
- [ ] Frontend deployed to Vercel (site live)
- [ ] Environment variables set correctly
- [ ] Can access `https://backend-url/docs` (API docs)
- [ ] Can load frontend at `https://frontend-url`
- [ ] Can create meeting in browser 1
- [ ] Can see meeting in browser 2
- [ ] Can drag task to update status
- [ ] Status visible in browser 1 after refresh

**If all checked: 🎉 Deployment successful!**

---

## Need Help?

- **Render Issues**: Check render.com dashboard → logs
- **Vercel Issues**: Check vercel.com dashboard → logs
- **CORS Problems**: Update `FRONTEND_URL` in Render backend
- **API Not Responding**: Verify backend Start Command in Render

