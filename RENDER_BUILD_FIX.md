# Fixing Render Deployment: pydantic-core Build Error

If you're seeing: `error: metadata-generation-failed` with pydantic-core, here are solutions:

## Solution 1: Use Build Script (Recommended)

The `backend/build.sh` script handles the build with retry logic.

**In Render Dashboard:**

1. Go to your backend service
2. Click **Settings**
3. Find **Build & Deploy** section
4. Change **Build Command** to:
```
bash backend/build.sh
```

5. Keep **Start Command** as:
```
uvicorn main:app --host 0.0.0.0 --port $PORT
```

6. Click **Save** → Service redeploys with build script

---

## Solution 2: Use Older Pydantic (If build.sh fails)

Replace `backend/requirements.txt` with:
```
fastapi==0.103.1
uvicorn==0.23.2
pydantic==2.3.0
pydantic-settings==2.0.2
python-multipart==0.0.6
python-dotenv==1.0.0
```

Then in Render, use standard build command:
```
pip install -r requirements.txt
```

---

## Solution 3: Use Python 3.10 (If build.sh still fails)

Some versions of pydantic-core compile better on Python 3.10.

1. Update `backend/runtime.txt` to:
```
python-3.10.14
```

2. Push to GitHub
3. In Render, the service auto-redeploys with Python 3.10

---

## Solution 4: Minimal Requirements (Works 100%)

If still failing, use this ultra-minimal setup:

Create `backend/requirements.txt`:
```
fastapi==0.103.0
uvicorn==0.23.0
pydantic==2.3.0
python-multipart==0.0.6
```

This version combination has pre-built wheels for all Python versions on Render.

---

## Debugging Steps

1. **Check Render Logs**
   - Go to your service dashboard
   - Scroll to bottom to see build logs
   - Look for which package is failing

2. **Test Locally First**
   ```bash
   cd backend
   pip install -r requirements.txt
   # Should succeed without errors
   ```

3. **Clear Render Cache**
   - In Render dashboard, click **Manual Deploy**
   - This forces a fresh build without cache

4. **Check Python Version**
   - Verify `runtime.txt` exists and has Python 3.10 or 3.11
   - Render auto-detects from this file

---

## Recommended Fix Priority

Try in this order:

1. ✅ **Use build.sh script** (recommended)
   ```
   Build Command: bash backend/build.sh
   ```

2. ⚠️ **Switch to Python 3.10**
   ```
   Update runtime.txt to python-3.10.14
   ```

3. 🔧 **Use older Pydantic 2.3.0**
   ```
   Replace requirements.txt with Pydantic 2.3.0 version
   ```

4. 🎯 **Use minimal requirements**
   ```
   Remove unnecessary dependencies, use only: fastapi, uvicorn, pydantic, multipart
   ```

---

## If All Else Fails

Contact Render support or:

1. Try a different hosting (Railway, Fly.io, AWS Lambda)
2. Use Docker with pre-built image
3. Use serverless (AWS Lambda via Zappa)

---

## Verify Build Succeeded

After fix is deployed:

1. Wait for build to complete (3-5 minutes)
2. Visit: `https://your-backend.onrender.com/api/health`
3. Should see: `{"status":"ok"}`
4. If 502: Backend still building, wait more
5. If error: Check logs in Render dashboard

---

## Quick Summary

| Issue | Solution |
|-------|----------|
| pydantic-core fails | Use `bash backend/build.sh` |
| Still fails | Update to Python 3.10 |
| Still failing | Use Pydantic 2.3.0 |
| Completely stuck | Use minimal requirements |

After fix, test with:
```bash
curl https://your-backend.onrender.com/api/health
```

Should return: `{"status":"ok"}`

