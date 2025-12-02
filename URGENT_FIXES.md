# URGENT: Fixes Required

## Issue 1: Icon Path Still Wrong (404 Error)

**Problem:** Server still has old build with `/src/assets/AIT.png` path
**Solution:** You MUST rebuild and re-upload

### Steps:
1. **Rebuild the project:**
   ```bash
   npm run build
   ```

2. **Upload these files to `public_html/`:**
   - All files from `dist/` folder
   - `public/AIT.png` → `public_html/AIT.png` (CRITICAL!)
   - `public/manifest.json` → `public_html/manifest.json` (updated)
   - `public/.htaccess` → `public_html/.htaccess`

3. **Clear browser cache:**
   - Hard refresh: `Ctrl+Shift+R`
   - Or use incognito mode

## Issue 2: Booking Form 400 Error

**Problem:** Form validation is failing - missing required fields

### Required Fields for Booking Form:
- `packageType` (required)
- `packageName` (required)
- `travelDate` (required for Hajj, Umrah, Flights, Tours, Visas)
- `adults` or `travelers` >= 1 (required)
- `name` (required)
- `email` (required, must be valid)
- `phone` (required)
- `passportNumber` (required for Hajj/Umrah only)
- `passportExpiry` (required for Hajj/Umrah only)

### Check Browser Console:
1. Open browser DevTools (F12)
2. Go to Network tab
3. Submit the form
4. Click on the failed request
5. Check "Payload" or "Request" tab to see what data is being sent
6. Check "Response" tab to see the error message

### Common Issues:
- Missing `packageType` or `packageName`
- Invalid email format
- Missing travel date
- Missing passport info for Hajj/Umrah

## Quick Fix Checklist

- [ ] Rebuild project: `npm run build`
- [ ] Upload `AIT.png` to `public_html/`
- [ ] Upload updated `manifest.json` to `public_html/`
- [ ] Upload all files from `dist/` to `public_html/`
- [ ] Clear browser cache
- [ ] Test icon: `https://www.aitravels.com/AIT.png`
- [ ] Test manifest: `https://www.aitravels.com/manifest.json`
- [ ] Check booking form data in browser console
- [ ] Verify all required fields are being sent

## Debug Booking Form

To see what's being sent, add this to browser console before submitting:
```javascript
// In browser console, before submitting form
// This will log the request data
```

Or check the Network tab in DevTools to see:
1. What data is being sent (Request Payload)
2. What error is returned (Response)

