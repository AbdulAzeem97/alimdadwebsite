# 🚀 AL IMDAD TRAVELS - Backend Setup Guide

## 🎯 **Overview**
This guide will help you set up a complete PHP backend system for your AL IMDAD TRAVELS website on Hostinger hPanel. The backend includes email functionality, database management, and admin panel.

## 📁 **Backend Files Structure**
```
backend/
├── contact-handler.php          # Contact form processing
├── booking-handler.php          # Booking form processing
├── newsletter-handler.php       # Newsletter subscription
├── config/
│   └── database.php            # Database configuration
├── admin/
│   └── index.php               # Admin panel
└── logs/                       # Log files (auto-created)
    ├── contact_submissions.log
    ├── booking_requests.log
    └── newsletter_activity.log
```

## ✅ **What's Included**

### **1. Contact Form Handler**
- ✅ **Email Processing**: Sends emails to info@kubixcreative.com
- ✅ **Form Validation**: Validates all required fields
- ✅ **Security**: Input sanitization and XSS protection
- ✅ **Logging**: Logs all submissions for tracking
- ✅ **Professional Email Templates**: Beautiful HTML emails

### **2. Booking Form Handler**
- ✅ **Package Booking**: Handles Hajj and Umrah bookings
- ✅ **Cost Calculation**: Automatic cost estimation
- ✅ **Passenger Management**: Adults, children, infants
- ✅ **Email Notifications**: Detailed booking emails
- ✅ **Booking IDs**: Unique tracking IDs

### **3. Newsletter System**
- ✅ **Subscription Management**: Subscribe/unsubscribe functionality
- ✅ **Welcome Emails**: Professional welcome messages
- ✅ **Database Storage**: Stores subscriber data
- ✅ **Email Marketing**: Ready for campaigns

### **4. Admin Panel**
- ✅ **Dashboard**: Overview of all submissions
- ✅ **Statistics**: Contact, booking, and subscriber counts
- ✅ **Recent Submissions**: View latest entries
- ✅ **Secure Login**: Admin authentication
- ✅ **Responsive Design**: Works on all devices

### **5. Database System**
- ✅ **MySQL Integration**: Full database support
- ✅ **Table Creation**: Automatic table setup
- ✅ **Data Backup**: Backup functionality
- ✅ **Optimization**: Database maintenance tools

## 🔧 **Setup Instructions**

### **Step 1: Upload Backend Files**

1. **Create Backend Directory**:
   - In your Hostinger hPanel, go to File Manager
   - Navigate to `public_html`
   - Create a new folder called `backend`

2. **Upload Files**:
   - Upload all backend files to the `backend` folder
   - Ensure proper file permissions (644 for files, 755 for folders)

### **Step 2: Database Setup**

1. **Create Database**:
   - Go to Hostinger hPanel → Databases → MySQL Databases
   - Create a new database (e.g., `alimdad_travels`)
   - Create a database user (e.g., `alimdad_user`)
   - Assign the user to the database with full privileges

2. **Update Database Configuration**:
   - Edit `backend/config/database.php`
   - Update these lines with your database details:
   ```php
   define('DB_NAME', 'your_database_name');
   define('DB_USER', 'your_database_username');
   define('DB_PASS', 'your_database_password');
   ```

3. **Create Tables**:
   - Access your website: `https://alimdad.kubixcreative.com/backend/config/database.php`
   - The tables will be created automatically when accessed

### **Step 3: Update React Code**

1. **Update Contact Form**:
   Edit `src/pages/Contact.tsx` and replace the Formspree code with:
   ```javascript
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setLoading(true);

     try {
       const response = await fetch('https://alimdad.kubixcreative.com/backend/contact-handler.php', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify({
           name: formData.name,
           email: formData.email,
           phone: formData.phone,
           service: formData.service,
           preferredContact: formData.preferredContact,
           message: formData.message,
         }),
       });

       const result = await response.json();

       if (result.success) {
         toast({
           title: "Message Sent Successfully! 🎉",
           description: result.message,
         });

         // Reset form
         setFormData({
           name: '',
           email: '',
           phone: '',
           service: '',
           message: '',
           preferredContact: 'phone'
         });
       } else {
         throw new Error(result.message);
       }
     } catch (error) {
       console.error('Error sending message:', error);
       toast({
         title: "Error Sending Message",
         description: error.message || "Please try again or contact us directly via phone/WhatsApp.",
         variant: "destructive",
       });
     } finally {
       setLoading(false);
     }
   };
   ```

2. **Add Booking Form Handler** (if you have booking forms):
   ```javascript
   const handleBookingSubmit = async (bookingData) => {
     try {
       const response = await fetch('https://alimdad.kubixcreative.com/backend/booking-handler.php', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify(bookingData),
       });

       const result = await response.json();
       return result;
     } catch (error) {
       console.error('Booking error:', error);
       throw error;
     }
   };
   ```

3. **Add Newsletter Subscription**:
   ```javascript
   const handleNewsletterSubscribe = async (email, name) => {
     try {
       const response = await fetch('https://alimdad.kubixcreative.com/backend/newsletter-handler.php', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify({ email, name }),
       });

       const result = await response.json();
       return result;
     } catch (error) {
       console.error('Newsletter error:', error);
       throw error;
     }
   };
   ```

### **Step 4: Configure Email Settings**

1. **Hostinger Email Configuration**:
   - Go to Hostinger hPanel → Email → Email Accounts
   - Create an email account: `noreply@alimdad.kubixcreative.com`
   - Use this email for sending automated emails

2. **Update Email Settings**:
   - The backend is configured to send emails to `info@kubixcreative.com`
   - All emails will come from `noreply@alimdad.kubixcreative.com`

### **Step 5: Admin Panel Setup**

1. **Access Admin Panel**:
   - URL: `https://alimdad.kubixcreative.com/backend/admin/`
   - Default credentials:
     - Username: `admin`
     - Password: `alimdad2025`

2. **Change Admin Password**:
   - Edit `backend/admin/index.php`
   - Change the `$admin_password` variable to a secure password

## 📧 **Email Templates**

### **Contact Form Email**
- **Subject**: "🕌 New Contact Form Submission - {name}"
- **Content**: Professional HTML template with all form details
- **Features**: Responsive design, company branding, contact information

### **Booking Request Email**
- **Subject**: "🕌 New Booking Request - {package_type} - {name}"
- **Content**: Detailed booking information with cost calculation
- **Features**: Package details, passenger information, special requirements

### **Newsletter Welcome Email**
- **Subject**: "🕌 Welcome to AL IMDAD TRAVELS Newsletter!"
- **Content**: Welcome message with newsletter benefits
- **Features**: Unsubscribe link, company information

## 🔒 **Security Features**

### **Input Validation**
- ✅ **Required Fields**: All required fields are validated
- ✅ **Email Validation**: Proper email format checking
- ✅ **Length Limits**: Maximum character limits for all fields
- ✅ **XSS Protection**: HTML special characters are escaped

### **CORS Protection**
- ✅ **Cross-Origin Requests**: Properly configured for React app
- ✅ **Method Validation**: Only POST requests are accepted
- ✅ **Header Security**: Secure headers configuration

### **Database Security**
- ✅ **Prepared Statements**: SQL injection protection
- ✅ **Input Sanitization**: All inputs are sanitized
- ✅ **Error Logging**: Secure error logging without exposing details

## 📊 **Admin Panel Features**

### **Dashboard Overview**
- **Statistics Cards**: Contact submissions, booking requests, newsletter subscribers
- **Recent Submissions**: Latest contact form submissions
- **Recent Bookings**: Latest booking requests with status

### **Data Management**
- **View Submissions**: All contact form submissions
- **View Bookings**: All booking requests with details
- **Export Data**: Download data for analysis

### **System Monitoring**
- **Error Logs**: View system errors and issues
- **Performance**: Monitor system performance
- **Backup**: Database backup functionality

## 🚀 **Deployment Checklist**

### **Before Deployment**
- [ ] Upload all backend files to Hostinger
- [ ] Create MySQL database and user
- [ ] Update database configuration
- [ ] Test database connection
- [ ] Update React code with new endpoints
- [ ] Configure email settings
- [ ] Change admin password

### **After Deployment**
- [ ] Test contact form submission
- [ ] Test booking form (if applicable)
- [ ] Test newsletter subscription
- [ ] Verify email delivery
- [ ] Access admin panel
- [ ] Check error logs
- [ ] Test on mobile devices

## 🔧 **Troubleshooting**

### **Common Issues**

#### **1. Database Connection Failed**
- Check database credentials in `config/database.php`
- Verify database exists and user has permissions
- Check Hostinger database status

#### **2. Emails Not Sending**
- Verify email account exists in Hostinger
- Check spam folder
- Verify email configuration
- Check error logs

#### **3. Form Not Submitting**
- Check browser console for errors
- Verify CORS settings
- Check file permissions
- Validate form data

#### **4. Admin Panel Not Working**
- Check file permissions
- Verify PHP session support
- Check database connection
- Validate login credentials

### **Error Logs**
- Contact submissions: `backend/logs/contact_submissions.log`
- Booking requests: `backend/logs/booking_requests.log`
- Newsletter activity: `backend/logs/newsletter_activity.log`
- System errors: Hostinger error logs

## 💰 **Cost Analysis**

### **Hostinger Requirements**
- **Shared Hosting**: Basic plan sufficient
- **PHP Support**: Included in all plans
- **MySQL Database**: Included in all plans
- **Email Accounts**: Included in all plans

### **No Additional Costs**
- ✅ **No Monthly Fees**: Unlike Formspree
- ✅ **No API Limits**: Unlimited submissions
- ✅ **Full Control**: Complete data ownership
- ✅ **Custom Features**: Add any functionality

## 🎉 **Benefits of This Backend**

### **Professional Features**
- ✅ **Custom Email Templates**: Branded, professional emails
- ✅ **Database Storage**: All data stored securely
- ✅ **Admin Panel**: Easy data management
- ✅ **Logging System**: Complete activity tracking

### **Business Benefits**
- ✅ **Lead Management**: Track all customer inquiries
- ✅ **Booking Management**: Manage Hajj and Umrah bookings
- ✅ **Email Marketing**: Newsletter subscriber management
- ✅ **Analytics**: Track form submissions and conversions

### **Technical Benefits**
- ✅ **Scalable**: Handles unlimited submissions
- ✅ **Secure**: Industry-standard security practices
- ✅ **Fast**: Optimized for performance
- ✅ **Reliable**: Robust error handling

## 📞 **Support**

### **Documentation**
- This setup guide covers all aspects
- Code is well-commented for easy understanding
- Error messages are user-friendly

### **Customization**
- All email templates can be customized
- Database structure can be modified
- Admin panel can be extended

### **Maintenance**
- Regular database backups recommended
- Monitor error logs for issues
- Update admin password regularly

## ✅ **Final Status**

**Backend System**: ✅ **Ready for Deployment**
**Email Functionality**: ✅ **Fully Configured**
**Database System**: ✅ **Complete Setup**
**Admin Panel**: ✅ **Secure and Functional**
**Security**: ✅ **Industry Standard**

**Next Steps**: Follow the setup instructions above to deploy your backend system on Hostinger hPanel.

---

**🎯 Your AL IMDAD TRAVELS website will now have a complete, professional backend system that handles all customer interactions, sends beautiful emails, and provides you with full control over your data!**
