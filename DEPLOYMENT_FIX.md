# Deployment Fix Guide

## Issues Fixed

### 1. MIME Type Errors
- Updated `.htaccess` to set correct MIME types for all file types
- Fixed rewrite rules to exclude static assets from React Router rewrites

### 2. Manifest.json Syntax Error
- Cleaned and validated `manifest.json`
- Set correct content-type header

## Critical: File Structure on Server

Your server structure should be:

```
www.aitravels.com/
├── .htaccess                    (from public/.htaccess)
├── index.html                   (from dist/)
├── manifest.json                (from dist/)
├── assets/                      (from dist/assets/)
│   ├── index-*.js
│   ├── vendor-*.js
│   ├── ui-*.js
│   ├── icons-*.js
│   ├── index-*.css
│   └── AIT-*.png
├── videos/                      (from public/videos/)
│   └── hajj-bg.mp4
└── backend/                     (PHP files only!)
    ├── booking-handler.php
    ├── contact-handler.php
    ├── newsletter-handler.php
    ├── test.php
    └── logs/                    (create this folder with 755 permissions)
```

## Important Notes

1. **DO NOT put frontend build files in `/backend/` folder**
   - The `/backend/` folder should ONLY contain PHP files
   - All frontend files (JS, CSS, HTML) should be in the root directory

2. **Upload Process:**
   ```bash
   # 1. Build the project
   npm run build
   
   # 2. Upload from dist/ folder:
   # - All files from dist/ go to root (www.aitravels.com/)
   # - .htaccess from public/ goes to root
   # - videos/ folder from public/ goes to root
   # - backend/ folder with PHP files goes to root/backend/
   ```

3. **File Permissions:**
   - Folders: 755
   - Files: 644
   - .htaccess: 644

4. **Test Backend:**
   After uploading, test:
   ```
   https://www.aitravels.com/backend/test.php
   ```
   Should return JSON, not HTML.

5. **Test Manifest:**
   ```
   https://www.aitravels.com/manifest.json
   ```
   Should return JSON with content-type: `application/manifest+json`

## If Errors Persist

1. **Clear browser cache** - Hard refresh (Ctrl+Shift+R)

2. **Check file paths** - Ensure all files are in correct locations

3. **Verify .htaccess is working:**
   - Check if mod_rewrite is enabled
   - Check server error logs

4. **Check file permissions:**
   - All files should be readable (644)
   - Folders should be executable (755)

5. **Verify MIME types:**
   - Check server response headers
   - JS files should have `Content-Type: application/javascript`
   - CSS files should have `Content-Type: text/css`

## Common Issues

### Issue: Files returning HTML instead of JS/CSS
**Solution:** Check that:
- Files actually exist on server
- .htaccess rewrite rules are excluding static assets
- File permissions are correct

### Issue: 422 errors on images
**Solution:** 
- Check file permissions (should be 644)
- Verify files exist in correct location
- Check server error logs

### Issue: Manifest syntax error
**Solution:**
- Verify manifest.json is valid JSON
- Check content-type header is `application/manifest+json`
- Ensure no BOM or hidden characters

