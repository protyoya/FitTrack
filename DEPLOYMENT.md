# Deploying FitTrack Pro to GitHub Pages

This guide will walk you through deploying your FitTrack Pro dashboard to GitHub Pages for free hosting.

## 📋 Prerequisites

- A GitHub account (create one at [github.com](https://github.com) if you don't have one)
- Git installed on your computer
- Your FitTrack Pro project files

## 🚀 Deployment Steps

### Step 1: Initialize Git Repository

Open Terminal and navigate to your project folder:

```bash
cd "/Users/protyoyadatta/Downloads/webtech project"
```

Initialize a new Git repository:

```bash
git init
```

### Step 2: Add All Files to Git

Add all your project files:

```bash
git add .
```

Commit the files:

```bash
git commit -m "Initial commit - FitTrack Pro"
```

### Step 3: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Enter a repository name (e.g., `fittrack-pro`)
5. Keep it **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### Step 4: Connect Local Repository to GitHub

Copy the repository URL from GitHub (it will look like: `https://github.com/YOUR_USERNAME/fittrack-pro.git`)

Run these commands (replace with your actual URL):

```bash
git remote add origin https://github.com/YOUR_USERNAME/fittrack-pro.git
git branch -M main
git push -u origin main
```

### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **"Settings"** (top menu)
3. Scroll down and click **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **"Save"**

### Step 6: Access Your Live Website

After a few minutes, your site will be live at:

```
https://YOUR_USERNAME.github.io/fittrack-pro/
```

GitHub will show you the URL in the Pages settings.

## 🔄 Updating Your Website

Whenever you make changes to your code:

```bash
# Add changes
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push origin main
```

Your website will automatically update within a few minutes!

## 📝 Quick Reference Commands

```bash
# Check status of your files
git status

# Add specific file
git add filename.html

# Add all files
git add .

# Commit changes
git commit -m "Your message here"

# Push to GitHub
git push origin main

# View commit history
git log

# Check remote repository
git remote -v
```

## ⚠️ Important Notes

1. **GitHub Pages is free** but repositories must be public
2. Your site URL will be: `https://username.github.io/repository-name/`
3. Changes take **1-5 minutes** to appear after pushing
4. The main HTML file **must be named** `index.html` (already done! ✓)
5. All files are **case-sensitive** on GitHub Pages

## 🎨 Custom Domain (Optional)

If you want to use your own domain (e.g., `www.fittrack.com`):

1. Buy a domain from a registrar (GoDaddy, Namecheap, etc.)
2. In GitHub Pages settings, add your custom domain
3. Update your domain's DNS settings to point to GitHub Pages
4. Follow GitHub's [custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## 🐛 Troubleshooting

### Site not showing up?
- Wait 5-10 minutes after enabling Pages
- Check that `index.html` is in the root directory
- Verify repository is public
- Check GitHub Actions tab for any errors

### 404 Error?
- Ensure you're using the correct URL format
- Check that all file paths are relative (not absolute)
- Verify all linked files (CSS, JS) exist

### Changes not appearing?
- Do a hard refresh: `Ctrl/Cmd + Shift + R`
- Clear browser cache
- Wait a few minutes for GitHub to rebuild

### Images or files not loading?
- Use relative paths: `./styles.css` instead of `/styles.css`
- Check file name capitalization (case-sensitive)

## 📱 Testing Before Deployment

Test locally with a simple HTTP server:

```bash
# Using Python 3
python3 -m http.server 8000

# Then open: http://localhost:8000
```

## 🔒 Privacy Considerations

- GitHub Pages sites are **always public**
- Anyone can view your source code
- Don't include sensitive information, API keys, or passwords
- FitTrack Pro uses localStorage (client-side only) ✓

## 🌟 Bonus: Add a README Badge

Add this to your GitHub repository README to show it's deployed:

```markdown
![Deployed](https://img.shields.io/badge/deployed-live-success)
[View Live Demo](https://YOUR_USERNAME.github.io/fittrack-pro/)
```

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [GitHub Desktop](https://desktop.github.com/) - GUI alternative to command line

---

## 🎉 Quick Start Script

Save this as `deploy.sh` and run it for quick deployments:

```bash
#!/bin/bash

echo "🚀 Deploying FitTrack Pro..."

# Add all changes
git add .

# Commit with timestamp
git commit -m "Update: $(date '+%Y-%m-%d %H:%M:%S')"

# Push to GitHub
git push origin main

echo "✅ Deployed! Your site will update in a few minutes."
```

Make it executable:
```bash
chmod +x deploy.sh
```

Run it:
```bash
./deploy.sh
```

---

**Your FitTrack Pro dashboard is now live on the internet! 🎊**

Share the link with friends, add it to your portfolio, or use it for your fitness tracking!
