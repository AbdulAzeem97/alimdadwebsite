# Production Email Setup Guide

## ✅ Completed Changes

All form submissions now send emails to: **info@aitravels.com**

### Updated Files:
1. ✅ `backend/contact-handler.php` - Email recipient: `info@aitravels.com`
2. ✅ `backend/booking-handler.php` - Email recipient: `info@aitravels.com`
3. ✅ `backend/newsletter-handler.php` - Reply-To: `info@aitravels.com`

## 🔧 Required Changes for Production

### 1. Update Frontend API URLs

When deploying to production, update these files to use your production domain:

**File: `src/pages/Contact.tsx` (Line ~51)**
```typescript
// Change from:
const response = await fetch('https://alimdad.kubixcreative.com/backend/contact-handler.php', {

// To your production domain:
const response = await fetch('https://yourdomain.com/backend/contact-handler.php', {
```

**File: `src/components/BookingSection.tsx` (Line ~149)**
```typescript
// Change from:
const response = await fetch('https://alimdad.kubixcreative.com/backend/booking-handler.php', {

// To your production domain:
const response = await fetch('https://yourdomain.com/backend/booking-handler.php', {
```

### 2. Update Website URLs in Email Templates

Update these files to reference your production website:

**File: `backend/contact-handler.php` (Line ~263)**
```php
// Change from:
<p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #f59e0b;'>alimdad.kubixcreative.com</a></p>

// To your production domain:
<p>Website: <a href='https://yourdomain.com' style='color: #f59e0b;'>yourdomain.com</a></p>
```

**File: `backend/booking-handler.php` (Line ~440)**
```php
// Change from:
<p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #059669;'>alimdad.kubixcreative.com</a></p>

// To your production domain:
<p>Website: <a href='https://yourdomain.com' style='color: #059669;'>yourdomain.com</a></p>
```

**File: `backend/newsletter-handler.php` (Lines ~356, ~459)**
```php
// Change from:
<p>Website: <a href='https://alimdad.kubixcreative.com' style='color: #f59e0b;'>alimdad.kubixcreative.com</a></p>
<p><a href='https://alimdad.kubixcreative.com/api/newsletter?email=$email' class='unsubscribe-link'>Unsubscribe from this newsletter</a></p>

// To your production domain:
<p>Website: <a href='https://yourdomain.com' style='color: #f59e0b;'>yourdomain.com</a></p>
<p><a href='https://yourdomain.com/api/newsletter?email=$email' class='unsubscribe-link'>Unsubscribe from this newsletter</a></p>
```

### 3. Email "From" Address (Optional but Recommended)

For better email deliverability, update the "From" address to match your production domain:

**Files to update:**
- `backend/contact-handler.php` (Line ~273)
- `backend/booking-handler.php` (Line ~451)
- `backend/newsletter-handler.php` (Lines ~366, ~468)

```php
// Current:
$headers[] = 'From: AL IMDAD TRAVELS <noreply@alimdad.kubixcreative.com>';

// Recommended for production:
$headers[] = 'From: AL IMDAD TRAVELS <noreply@yourdomain.com>';
// OR
$headers[] = 'From: AL IMDAD TRAVELS <info@aitravels.com>';
```

**Note:** The email will still work with the current "From" address, but using your domain improves deliverability and reduces spam filtering.

## 📋 Production Checklist

Before going live, ensure:

- [ ] All API URLs in frontend point to production domain
- [ ] All website URLs in email templates use production domain
- [ ] Email `info@aitravels.com` is set up and receiving emails
- [ ] Test form submissions work correctly
- [ ] Check spam folder initially to ensure emails are being delivered
- [ ] Verify email headers are correct for your hosting provider

## 🧪 Testing

After deployment, test:

1. **Contact Form** (`/contact` page)
   - Submit a test message
   - Verify email received at `info@aitravels.com`

2. **Booking Forms** (Home page booking section)
   - Test each service type (Hajj, Umrah, Flights, Visas, Tours, Study Abroad)
   - Verify emails received with correct information

3. **Newsletter** (if applicable)
   - Test subscription
   - Verify welcome email received

## 📧 Email Configuration

The PHP `mail()` function is used, which works with most hosting providers including Hostinger. If emails are not being delivered:

1. Check hosting email settings
2. Verify `info@aitravels.com` email account exists
3. Check spam/junk folders
4. Contact hosting support if needed

## ✅ Current Status

- ✅ Email recipient: `info@aitravels.com` (All forms)
- ✅ Reply-To: User's email address (so you can reply directly)
- ⚠️ API URLs: Need to update to production domain
- ⚠️ Website URLs in emails: Need to update to production domain
- ⚠️ From address: Can be updated for better deliverability

