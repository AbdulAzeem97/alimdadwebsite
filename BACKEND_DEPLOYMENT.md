# Backend Deployment Guide

## Where to Upload Backend Files

### Option 1: Upload to Root Directory (Recommended)
Upload the `backend/` folder to your `public_html/` directory:

```
public_html/
├── index.html              (from dist/)
├── manifest.json           (from dist/)
├── assets/                 (from dist/assets/)
├── videos/                 (from public/videos/)
└── backend/                ← Upload entire backend/ folder here
    ├── booking-handler.php
    ├── contact-handler.php
    ├── newsletter-handler.php
    ├── test.php
    └── logs/               (create this folder with 755 permissions)
```

**Result:** Backend will be accessible at:
- `https://www.aitravels.com/backend/booking-handler.php`
- `https://www.aitravels.com/backend/contact-handler.php`
- `https://www.aitravels.com/backend/test.php`

### Option 2: Upload Outside public_html (If you have access)
If your hosting allows, you can upload backend outside public_html:

```
/
├── public_html/            (frontend files here)
│   ├── index.html
│   ├── assets/
│   └── ...
└── backend/                (outside public_html - more secure)
    ├── booking-handler.php
    └── ...
```

Then update the API URLs in your frontend code to point to the correct path.

## Step-by-Step Upload Instructions

### 1. Upload Frontend (dist folder)
- Upload ALL files from `dist/` folder to `public_html/`
- Upload `.htaccess` from `public/` to `public_html/`
- Upload `videos/` folder from `public/` to `public_html/`

### 2. Upload Backend
**Using File Manager:**
1. Go to your hosting File Manager
2. Navigate to `public_html/`
3. Create a new folder called `backend` (if it doesn't exist)
4. Upload all PHP files from your local `backend/` folder:
   - `booking-handler.php`
   - `contact-handler.php`
   - `newsletter-handler.php`
   - `test.php`

**Using FTP:**
1. Connect via FTP client (FileZilla, WinSCP, etc.)
2. Navigate to `public_html/`
3. Create `backend/` folder
4. Upload all PHP files to `public_html/backend/`

### 3. Set File Permissions
After uploading, set permissions:
- **Folders:** 755
- **PHP files:** 644
- **logs/ folder:** 755 (create this folder inside backend/)

### 4. Create logs Folder
1. Inside `public_html/backend/`, create a folder named `logs`
2. Set permissions to 755
3. This folder will store log files

## Final Structure Should Look Like:

```
public_html/
├── .htaccess
├── index.html
├── manifest.json
├── assets/
│   ├── index-*.js
│   ├── vendor-*.js
│   ├── ui-*.js
│   ├── icons-*.js
│   ├── index-*.css
│   └── AIT-*.png
├── videos/
│   └── hajj-bg.mp4
└── backend/
    ├── booking-handler.php
    ├── contact-handler.php
    ├── newsletter-handler.php
    ├── test.php
    └── logs/              (create this - 755 permissions)
```

## Testing After Upload

1. **Test Backend:**
   ```
   https://www.aitravels.com/backend/test.php
   ```
   Should return JSON: `{"success":true,"message":"Backend is working correctly!",...}`

2. **Test Forms:**
   - Try submitting contact form
   - Try submitting booking/quote request
   - Check if emails are received at `info@aitravels.com`

3. **Check Logs:**
   - Logs will be created in `backend/logs/` folder
   - Check file permissions if logs aren't being created

## Important Notes

1. **Backend folder MUST be inside public_html/** (unless you have special server access)
2. **All PHP files must be in the backend/ folder**
3. **Create logs/ folder with write permissions (755)**
4. **Frontend code already points to:** `https://www.aitravels.com/backend/...`
5. **No need to change any code** - just upload the files!

## Troubleshooting

### If backend/test.php returns 404:
- Check if `backend/` folder exists in `public_html/`
- Check file permissions (should be 644)
- Verify PHP is enabled on your server

### If backend/test.php returns HTML instead of JSON:
- Check if `.htaccess` is in root directory
- Verify `.htaccess` has the backend exclusion rule
- Check server error logs

### If forms don't work:
- Test `backend/test.php` first
- Check browser console for errors
- Verify API URLs in frontend code point to correct domain
- Check server error logs in hosting panel

