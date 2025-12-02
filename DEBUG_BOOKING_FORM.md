# Debug Booking Form 400 Error

## Current Issue
Booking form is returning 400 error with "validation failed" message.

## How to Debug

### Step 1: Check Browser Console
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Submit the booking form
4. Look for:
   - `Validation errors:` - This will show which fields are failing
   - `Request data sent:` - This shows what data was sent to backend

### Step 2: Check Network Tab
1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Submit the booking form
4. Find the request to `booking-handler.php`
5. Click on it
6. Check:
   - **Payload/Request** tab - See what data was sent
   - **Response** tab - See the exact error from backend

### Step 3: Common Validation Errors

The backend requires these fields:

#### For ALL services:
- ✅ `packageType` - Service type (hajj, umrah, flights, etc.)
- ✅ `packageName` - Package name (auto-generated)
- ✅ `name` - Customer name
- ✅ `email` - Valid email address
- ✅ `phone` - Phone number
- ✅ `adults` or `travelers` - At least 1

#### For Hajj/Umrah:
- ✅ `travelDate` - Travel date
- ✅ `passportNumber` - Passport number
- ✅ `passportExpiry` - Passport expiry date

#### For Flights/Tours/Visas:
- ✅ `travelDate` - Travel date

#### For Study Abroad:
- ✅ `travelDate` - NOT required (optional)

## Quick Fix Checklist

Check if these fields are being sent:

1. **Name field:**
   - Check if `formData.clientName` or `formData.studentName` has value
   - Field name in form might be different

2. **Email field:**
   - Check if `formData.email` or `formData.studentEmail` has value
   - Must be valid email format

3. **Phone field:**
   - Check if `formData.contactNumber` or `formData.studentContact` has value

4. **Travelers/Adults:**
   - Check if `formData.travelers` has value
   - Should be at least 1

5. **Package Name:**
   - Should be auto-generated based on service type
   - Check if service type is correct

## Test the Backend Directly

You can test the backend with this curl command (replace with actual values):

```bash
curl -X POST https://www.aitravels.com/backend/booking-handler.php \
  -H "Content-Type: application/json" \
  -d '{
    "packageType": "flights",
    "packageName": "Test Flight",
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "adults": 1,
    "travelDate": "2025-12-01"
  }'
```

This will show you the exact validation error.

## Next Steps

1. Check browser console for validation errors
2. Check Network tab for request/response
3. Verify all required fields are filled in the form
4. Check if form field names match what the code expects

