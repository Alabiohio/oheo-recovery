# Deployment Guide - Oheo Recovery

## 🌐 Deployment Options

This is a static site (HTML, CSS, JavaScript only) - no server or database needed. Choose any platform below.

---

## 🚀 Option 1: Vercel (Recommended) ⭐

### Free, Fast, Professional

#### Requirements
- GitHub account (or email)

#### Steps

1. **Install Vercel CLI** (Optional, but recommended)
   ```bash
   npm install -g vercel
   ```

2. **Deploy from Command Line**
   ```bash
   cd /path/to/Retrieved
   vercel
   ```
   Follow the prompts and select your project settings.

3. **Or Deploy via Web**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import GitHub repository
   - Deploy in one click

4. **Custom Domain**
   - In Vercel dashboard: Settings → Domains
   - Add your domain
   - Update DNS records (shown in dashboard)

#### Benefits
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ CDN (global fast speeds)
- ✅ Instant deployments
- ✅ Custom domains
- ✅ Analytics included

---

## 🚀 Option 2: Netlify

### Simple, Intuitive, Great Support

#### Steps

1. **Via Web Interface** (Easiest)
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub/Google/email
   - Click "New site from Git"
   - Connect GitHub repository
   - Deploy (Netlify auto-detects static site)

2. **Via Drag & Drop**
   - Go to netlify.com
   - Drag entire project folder into browser
   - Site deploys instantly
   - Get random URL (e.g., `purple-elephant-5432.netlify.app`)

3. **Via CLI**
   ```bash
   npm install -g netlify-cli
   cd /path/to/Retrieved
   netlify deploy
   ```

4. **Custom Domain**
   - In Netlify: Site settings → Domain management
   - Add custom domain
   - Follow DNS setup instructions

#### Benefits
- ✅ Free hosting
- ✅ Built-in SSL/HTTPS
- ✅ Global CDN
- ✅ Form handling available
- ✅ Instant deploys

---

## 🚀 Option 3: GitHub Pages

### Free, Integrated with GitHub

#### Steps

1. **Create Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/oheo-recovery.git
   git push -u origin main
   ```

2. **Enable Pages**
   - Go to GitHub repo
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: main (or gh-pages)
   - Folder: / (root)
   - Save

3. **Wait for Deployment**
   - GitHub builds and deploys automatically
   - Site available at: `https://username.github.io/oheo-recovery`

4. **Custom Domain**
   - Settings → Pages → Custom domain
   - Enter your domain (e.g., recovery.example.com)
   - Update DNS to point to GitHub Pages

#### Benefits
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ Version control
- ✅ GitHub integration

---

## 🚀 Option 4: Traditional Hosting (cPanel/FTP)

### Shared Hosting, Dedicated Server, VPS

#### Steps

1. **Get FTP Credentials**
   - From hosting provider's control panel
   - Username, password, FTP server address

2. **Connect via FTP Client**
   - Download [FileZilla](https://filezilla-project.org/) (free)
   - File → Site Manager
   - Enter FTP details
   - Connect

3. **Upload Files**
   - Navigate to `public_html` or `www` folder
   - Upload all files:
     - `index.html`
     - `recovery.html`
     - `styles/` folder
     - `scripts/` folder
     - `assets/` folder

4. **Access Site**
   - Visit `https://yourdomain.com`
   - Site should load automatically

#### Benefits
- ✅ Full control
- ✅ Multiple options
- ✅ Email hosting often included
- ✅ SSL usually included

---

## 🌐 Using a Custom Domain

### Option A: Buy Domain & Update DNS

1. **Buy Domain**
   - Namecheap.com
   - GoDaddy.com
   - Google Domains
   - Cloudflare.com

2. **Point to Your Host**

   **For Vercel:**
   ```
   Add these to DNS settings:
   A record: 76.76.19.112
   AAAA record: 2620:4d:4000:6259:7:7:0:1
   ```

   **For Netlify:**
   ```
   CNAME: (provided in Netlify dashboard)
   A records: (provided in Netlify dashboard)
   ```

   **For GitHub Pages:**
   ```
   CNAME file: (create with domain name)
   A records: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   ```

3. **Wait for DNS**
   - Takes 24-48 hours typically
   - Check status: [DNS Checker](https://dnschecker.org)

### Option B: Use Subdomain

- Easier than main domain
- Example: `recovery.example.com`
- Setup often faster

---

## 🔒 SSL/HTTPS

### Automatic (Recommended)
- Vercel: ✅ Automatic
- Netlify: ✅ Automatic
- GitHub Pages: ✅ Automatic
- Traditional: Usually included with domain

### Manual
If not automatic:
- Use [Let's Encrypt](https://letsencrypt.org/) (free)
- Or buy from hosting provider

---

## 📊 SEO Optimization for Deployment

### Before Deploying

1. **Update Meta Tags** (in HTML files)
   ```html
   <title>Your Company - Website Recovery Services</title>
   <meta name="description" content="Your description here">
   <meta property="og:image" content="your-image-url">
   ```

2. **Add sitemap.xml** (optional but recommended)
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://yourdomain.com/</loc>
     </url>
     <url>
       <loc>https://yourdomain.com/recovery.html</loc>
     </url>
   </urlset>
   ```

3. **Add robots.txt** (optional)
   ```
   User-agent: *
   Allow: /
   Sitemap: https://yourdomain.com/sitemap.xml
   ```

### After Deploying

1. **Google Search Console**
   - Add your site
   - Submit sitemap
   - Monitor indexing

2. **Google Analytics**
   - Set up tracking
   - Monitor traffic

3. **Bing Webmaster Tools**
   - Register site
   - Submit sitemap

---

## 🚀 Continuous Deployment

### Auto-Deploy on Push (Recommended)

**For GitHub → Vercel/Netlify:**
- Both auto-deploy on every push to main
- No additional setup needed
- Deployments show in GitHub commits

**Setup CI/CD Pipeline:**
```yaml
# .github/workflows/deploy.yml
name: Deploy
on: [push]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy
        run: npm run build
```

---

## 📱 Testing After Deployment

### Checklist

- [ ] Site loads on desktop
- [ ] Site loads on mobile
- [ ] Site loads on tablet
- [ ] All links work
- [ ] Images load correctly
- [ ] Animations play smoothly
- [ ] Forms work (if added)
- [ ] SSL certificate valid (https)
- [ ] Mobile menu works
- [ ] Page title shows correctly

### Mobile Testing

```bash
# Use browser DevTools
F12 → Toggle device toolbar (Ctrl+Shift+M)
Test: iPhone, iPad, Android devices
```

---

## 🆘 Troubleshooting

### Site Not Found
- Check DNS propagation: [dnschecker.org](https://dnschecker.org)
- Verify domain is pointing to correct host
- Wait 24-48 hours for DNS

### 404 Errors
- Ensure `index.html` exists in root
- Check file names match (case-sensitive)
- Verify folder structure

### Styles Not Loading
- Check CSS file path: `styles/style.css`
- Hard refresh (Ctrl+Shift+R)
- Check browser console for 404s

### Images Not Showing
- Verify images in `assets/images/`
- Check `<img src>` paths
- Use relative paths only

### HTTPS Not Working
- Wait for SSL certificate
- Clear browser cache
- Try incognito window
- Check hosting SSL settings

---

## 💡 Pro Tips

### Backups
- Keep local git repository
- Push to GitHub as backup
- Export files periodically

### Monitoring
- Enable analytics (Google, Vercel, Netlify)
- Monitor uptime (UptimeRobot free)
- Get alerts for downtime

### Performance
- Use CDN (Vercel/Netlify included)
- Optimize images before upload
- Use gzip compression (usually automatic)

### Email
- Use forwarding service for professional email
- Zoho Mail, Google Workspace, or host email

### SSL Certificate
- Let's Encrypt: Free, auto-renew
- Paid: Domain validation, wildcard options

---

## 🎯 Recommended Setup

### Best All-Around
1. **Domain**: Namecheap.com
2. **Hosting**: Vercel (free tier)
3. **Email**: Zoho Mail (free tier)
4. **Analytics**: Google Analytics (free)
5. **Monitoring**: UptimeRobot (free)

### For Maximum Control
1. **Domain**: Cloudflare (also DNS)
2. **Hosting**: DigitalOcean $5/month
3. **Email**: Same hosting
4. **Analytics**: Plausible or Fathom

---

## 📞 Support

### If Something Goes Wrong

1. **Check Status Pages**
   - Vercel Status: status.vercel.com
   - Netlify Status: statuspage.io/pages/netlify

2. **Review Docs**
   - Vercel: vercel.com/docs
   - Netlify: docs.netlify.com
   - GitHub Pages: docs.github.com/pages

3. **Check Browser Console**
   - F12 → Console tab
   - Look for error messages
   - Fix and redeploy

---

## 🎉 You're Live!

Once deployed, your site is live and accessible worldwide!

### Next Steps
1. Share link on social media
2. Set up email automation
3. Monitor analytics
4. Plan future updates
5. Gather feedback

---

**Happy deploying! 🚀**
