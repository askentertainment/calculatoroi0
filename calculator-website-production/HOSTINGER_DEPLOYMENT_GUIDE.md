# 🚀 Hostinger Deployment Guide - Calculator Tools Website

## Step-by-Step Deployment Instructions for Hostinger

### Phase 1: Prepare Your Files

1. **Download the Production Package**
   - Download `calculator-website-production.zip` from Replit
   - Extract the ZIP file to your computer
   - You should see these files:
     ```
     calculator-tools/
     ├── index.html
     ├── gst-calculator.html
     ├── profit-loss-calculator.html
     ├── script.js
     ├── gst-calculator.js
     ├── profit-loss-calculator.js
     ├── styles.css
     ├── .htaccess
     └── README.md
     ```

### Phase 2: Access Your Hostinger Account

2. **Login to Hostinger**
   - Go to [hostinger.com](https://hostinger.com)
   - Login to your account
   - Navigate to your hosting control panel (hPanel)

3. **Access File Manager**
   - In hPanel, click on "File Manager"
   - Navigate to your domain's folder (usually named after your domain)
   - Open the `public_html` folder (this is your website's root directory)

### Phase 3: Upload Your Website

4. **Clear Existing Files (if any)**
   - Delete any existing files in `public_html` (like default index.html)
   - Keep only: `.htaccess` (if it exists), `cgi-bin` folder

5. **Upload Your Calculator Files**
   - Click "Upload Files" in File Manager
   - Select all your extracted files:
     - index.html
     - gst-calculator.html
     - profit-loss-calculator.html
     - script.js
     - gst-calculator.js
     - profit-loss-calculator.js
     - styles.css
     - .htaccess
   - Wait for upload to complete (should be very fast - small files)

6. **Set File Permissions**
   - Select all uploaded files
   - Right-click → "Permissions" → Set to `644`
   - For folders (if any), set permissions to `755`

### Phase 4: Configure Your Domain

7. **SSL Certificate (HTTPS)**
   - In hPanel, go to "SSL" section
   - Enable "Free SSL Certificate" for your domain
   - Wait 5-10 minutes for SSL to activate

8. **Test Your Website**
   - Visit: `https://yourdomain.com`
   - Should show the Percentage Calculator (main page)
   - Test navigation to other calculators:
     - `https://yourdomain.com/gst-calculator.html`
     - `https://yourdomain.com/profit-loss-calculator.html`

### Phase 5: Optimization (Optional but Recommended)

9. **Enable Cloudflare (Free CDN)**
   - In hPanel, go to "Website" → "Cloudflare"
   - Follow the setup wizard
   - This will make your site faster worldwide

10. **Setup Email (Optional)**
    - In hPanel, go to "Email" to create professional email addresses
    - Example: info@yourdomain.com

### Phase 6: Final Testing Checklist

✅ **Test All Pages Load**
- Main page (Percentage Calculator)
- GST Calculator page
- Profit/Loss Calculator page

✅ **Test All Functionality**
- Real-time calculations work
- Dark/light theme toggle
- Navigation between pages
- Mobile responsiveness

✅ **Test Performance**
- Page load speed (should be very fast)
- All buttons and inputs work
- No JavaScript errors (check browser console)

## 🛠 Troubleshooting Common Issues

### Issue: "File not found" or 404 errors
**Solution:** 
- Ensure files are in `public_html` folder, not a subfolder
- Check file names are exactly correct (case-sensitive)

### Issue: CSS/JavaScript not loading
**Solution:**
- Check file permissions are set to 644
- Clear browser cache
- Verify .htaccess file was uploaded

### Issue: SSL certificate not working
**Solution:**
- Wait up to 24 hours for SSL to fully propagate
- Contact Hostinger support if still not working after 24h

### Issue: Site loads but calculators don't work
**Solution:**
- Check browser console for JavaScript errors
- Ensure all .js files uploaded correctly
- Test in different browsers

## 📊 Performance Optimizations Included

- **Gzip compression** enabled via .htaccess
- **Browser caching** configured for 1 year
- **Security headers** added
- **Minified and optimized** code structure
- **Mobile-first responsive** design

## 🔧 Hostinger-Specific Features You Can Use

1. **Website Builder Integration** (if needed later)
2. **One-Click WordPress** (if you want to add a blog)
3. **Database access** (MySQL - though not needed for this static site)
4. **Cron jobs** (for any future automation)
5. **Backup & restore** (automatic backups of your site)

## 📈 After Going Live

### Monitor Your Site
- Use Google Analytics (add tracking code if needed)
- Monitor site speed with Google PageSpeed Insights
- Check mobile-friendliness with Google Mobile-Friendly Test

### SEO Optimization
- Submit sitemap to Google Search Console
- Your site already includes proper meta tags
- Consider adding Google Analytics for visitor tracking

## 💡 Pro Tips for Hostinger

1. **Domain Propagation**: New domains can take 24-48 hours to fully propagate
2. **Cache**: Hostinger has built-in caching - clear it if you upload changes
3. **Backups**: Hostinger automatically backs up your files
4. **Support**: Use live chat for quick technical support

## 🎯 Expected Results

After deployment, your website will:
- Load in under 2 seconds globally
- Work perfectly on all devices (desktop, tablet, mobile)
- Have professional calculator tools
- Be secure with HTTPS
- Be optimized for search engines

Your calculator tools website will be fully operational and professional!

---

**Need Help?** Contact Hostinger support through your hPanel if you encounter any issues during deployment.