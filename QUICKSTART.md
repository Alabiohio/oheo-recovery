# Quick Start Guide - Oheo Recovery

## 🎯 Getting Started in 5 Minutes

### Step 1: Open the Site
```bash
# Simply open in your browser
open index.html
# Or right-click → Open with Browser
```

### Step 2: View the Two Pages
- **Home Page**: Shows services, process, and featured cases
- **Recovery Verification**: Shows detailed recovery proof

### Step 3: Explore the Features
- Hover over buttons and cards
- Scroll to see animations
- Click images to open in modal
- Watch counters animate
- Check the recovery timeline

## 📝 Quick Customization

### Change Company Name
1. Find all instances of "Oheo Recovery"
2. Replace with your company name
3. Update in both HTML files

### Update Recovery Details
1. Open `recovery.html`
2. Look for elements with ID: `recovery-id`, `recovery-date`
3. These auto-generate - or set manually
4. Update statistics in the stats section

### Add Your Images
1. Save images to `assets/images/`
2. Update src attributes in HTML:
   ```html
   <img src="assets/images/your-image.jpg" alt="description">
   ```

### Change Colors
1. Edit `styles/style.css` at the top:
   ```css
   :root {
     --bg-primary: #0f172a;      /* Dark background */
     --color-primary: #3b82f6;   /* Blue */
     --color-accent: #22c55e;    /* Green */
   }
   ```

## 🎨 File Locations

| What | Where |
|------|-------|
| Home Page | `index.html` |
| Recovery Page | `recovery.html` |
| Styling | `styles/style.css` |
| Animations | `scripts/app.js` |
| Images | `assets/images/` |
| Logos | `assets/logos/` |
| Icons | `assets/icons/` |

## 🚀 Deploy Instantly

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts
```

### Deploy to Netlify
1. Go to netlify.com
2. Drag & drop the project folder
3. Done!

### Deploy to GitHub Pages
```bash
git add .
git commit -m "Initial commit"
git push origin main
```
Then enable Pages in repo settings.

## 💡 Tips & Tricks

### Add a Recovery Case
1. Copy `recovery.html` to `recovery-2.html`
2. Change recovery ID to new case number
3. Update details and images
4. Link from home page

### Enable Google Analytics
Add to HTML `<head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Contact Form
Use a service like Formspree:
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
  <input type="email" name="email" required>
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

### Make Logo Interactive
```html
<!-- Make logo link to home -->
<a href="index.html" class="logo">Oheo Recovery</a>
```

## 🐛 Troubleshooting

### Images Not Showing
- Check file path is correct
- Ensure images are in `assets/images/` folder
- Use relative paths: `assets/images/file.jpg`

### Animations Not Playing
- Check JavaScript is enabled
- Open browser console (F12) for errors
- Verify CSS is loading

### Mobile Not Responsive
- Hard refresh browser (Ctrl+Shift+R)
- Check media queries in CSS
- Test in browser DevTools

### Recovery ID Not Changing
- Check `scripts/app.js` is loaded
- Open console to see auto-generated ID
- Can manually set in HTML if preferred

## 📊 What Gets Auto-Generated

- ✅ Recovery ID (e.g., OHR-2026-001)
- ✅ Recovery Date (Current date)
- ✅ Counter Animations (Stats count up)
- ✅ Scroll Reveal (Elements fade in)

## 🎓 Understanding the Code

### CSS Structure
```
:root                 - Color variables
Typography           - H1, H2, P styles
Layout               - Container, grid
Navigation           - Sticky nav
Buttons              - 3 styles
Components           - Cards, badges
Animations           - Keyframes
Responsive           - Media queries
```

### JavaScript Structure
```
Utilities            - Helper functions
Scroll Reveal        - IntersectionObserver
Counters             - Animate numbers
Recovery ID          - Generate IDs
Navigation           - Smooth scroll
Modal                - Image enlargement
Performance          - Web vitals logging
```

## ✨ Best Practices

1. **Always backup** before making changes
2. **Test on mobile** before deploying
3. **Update meta tags** with your info
4. **Optimize images** before uploading
5. **Test all links** work correctly
6. **Check on different browsers**
7. **Monitor analytics** after deployment

## 📞 Need Help?

- Check `IMPLEMENTATION.md` for full documentation
- Review inline CSS comments
- Use browser DevTools (F12)
- Test on desktop/mobile/tablet
- View source code to understand structure

## 🎉 You're All Set!

Your Oheo Recovery site is ready to use, customize, and deploy.

**Happy building! 🚀**

---

Need a custom domain? Get one from:
- Namecheap
- GoDaddy
- Google Domains
- Cloudflare

Then configure DNS to point to your hosting provider.
