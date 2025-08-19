# Calculator Tools Website

A comprehensive suite of free online calculator tools built with HTML, CSS, and JavaScript.

## Features

### 📊 Percentage Calculator
- Basic percentage calculations
- "What % of X is Y?" mode
- "X is what % of Y?" mode
- Real-time calculations as you type
- Step-by-step explanations

### 🧾 GST Calculator
- Add GST (Inclusive) calculations
- Remove GST (Exclusive) calculations
- Indian rupee formatting
- Detailed breakdown with GST amount, net amount, and gross amount

### 💰 Profit/Loss Calculator
- Calculate profit, loss, and percentages
- Visual color coding (green for profit, red for loss, gray for break-even)
- Business-focused step-by-step explanations

## Design Features
- Modern responsive design with Tailwind CSS
- Dark/Light theme toggle with system preference detection
- Mobile-first approach
- Smooth animations and transitions
- SEO optimized with proper meta tags
- Accessibility features and keyboard shortcuts

## File Structure

```
calculator-website/
├── index.html                      # Percentage Calculator (main page)
├── gst-calculator.html            # GST Calculator page
├── profit-loss-calculator.html    # Profit/Loss Calculator page
├── script.js                      # Percentage Calculator JavaScript
├── gst-calculator.js              # GST Calculator JavaScript
├── profit-loss-calculator.js      # Profit/Loss Calculator JavaScript
├── styles.css                     # Shared CSS styles
├── replit.md                      # Project documentation
└── README.md                      # This file
```

## How to Host on Your Web Server

### Option 1: Traditional Web Hosting (Recommended)

1. **Download the Files**
   - Extract the `calculator-website.zip` file
   - You'll get all HTML, CSS, JS, and documentation files

2. **Upload to Your Web Server**
   - Via FTP/SFTP client (FileZilla, WinSCP, etc.)
   - Via web hosting control panel file manager
   - Via SSH/command line

3. **File Placement**
   ```
   your-domain.com/
   ├── index.html              # Main page
   ├── gst-calculator.html
   ├── profit-loss-calculator.html
   ├── script.js
   ├── gst-calculator.js
   ├── profit-loss-calculator.js
   └── styles.css
   ```

4. **Set Main Page**
   - Ensure `index.html` is set as the default/index page
   - Most servers automatically serve `index.html` as the homepage

### Option 2: Static Site Hosting Services

#### Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the extracted folder
3. Your site will be live instantly with a custom URL

#### Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import your project or drag/drop files
3. Automatic deployment and custom domain support

#### GitHub Pages (Free)
1. Create a new GitHub repository
2. Upload all files to the repository
3. Enable GitHub Pages in repository settings

### Option 3: VPS/Cloud Server

#### Apache Setup
```bash
# Copy files to web directory
sudo cp -r calculator-website/* /var/www/html/

# Set proper permissions
sudo chown -R www-data:www-data /var/www/html/
sudo chmod -R 755 /var/www/html/
```

#### Nginx Setup
```bash
# Copy files to web directory
sudo cp -r calculator-website/* /var/www/html/

# Basic nginx config
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
}
```

## Server Requirements

### Minimum Requirements
- Any web server (Apache, Nginx, IIS)
- No server-side processing required
- No database needed
- Static file hosting capability

### Recommended Setup
- HTTPS/SSL certificate for security
- Gzip compression enabled
- Browser caching headers
- CDN for faster loading (optional)

## Performance Optimization

### For Production Use
1. **Replace Tailwind CDN**
   ```bash
   # Install Tailwind CSS locally
   npm install -D tailwindcss
   npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
   ```

2. **Enable Compression**
   ```apache
   # Apache .htaccess
   <IfModule mod_deflate.c>
       AddOutputFilterByType DEFLATE text/plain text/html text/xml text/css text/javascript application/javascript
   </IfModule>
   ```

3. **Browser Caching**
   ```apache
   # Apache .htaccess
   <IfModule mod_expires.c>
       ExpiresActive On
       ExpiresByType text/css "access plus 1 year"
       ExpiresByType application/javascript "access plus 1 year"
   </IfModule>
   ```

## Domain Configuration

### DNS Settings
- Point A record to your server IP
- Add CNAME for www subdomain
- Consider adding CDN (Cloudflare, etc.)

### SSL Certificate
- Use Let's Encrypt for free SSL
- Or obtain SSL from your hosting provider
- Ensure HTTPS redirect is configured

## Testing Your Live Website

After hosting, test these features:
1. All three calculators load properly
2. Navigation between pages works
3. Dark/light theme toggle functions
4. Real-time calculations work
5. Mobile responsiveness
6. All links in footer work

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## SEO Features Included

- Meta descriptions and keywords
- Open Graph tags for social media
- Schema.org markup for calculators
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## Support

For technical issues:
1. Check browser console for JavaScript errors
2. Verify all files uploaded correctly
3. Ensure proper file permissions on server
4. Test in different browsers

## License

This project is open source and available for personal and commercial use.

---

**Ready to go live!** Simply upload the files to your web server and your calculator tools website will be running.