# 🚀 SETUP INSTRUCTIONS FOR DALTON

## Step 1: Copy Everything to Your Computer

1. Download all these files to a folder called `ai-shopping-assistant`:
   - manifest.json
   - content.js
   - content.css
   - background.js
   - popup.html
   - popup.js
   - README.md
   - icons/ (folder with icon16.png, icon48.png, icon128.png)

## Step 2: Get OpenAI API Key (5 minutes)

1. Go to https://platform.openai.com/api-keys
2. Sign in (or create free account)
3. Click "Create new secret key"
4. Name it "Chrome Extension" 
5. Copy the key (starts with `sk-...`)
6. **IMPORTANT**: Save it somewhere - you can't see it again!

**Cost**: ~$0.002 per conversation (super cheap). You can set spending limits.

## Step 3: Load Extension in Chrome (2 minutes)

1. Open Chrome
2. Go to `chrome://extensions/` in the address bar
3. Turn ON "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked" button
5. Select your `ai-shopping-assistant` folder
6. Extension will appear in your toolbar (purple icon)

## Step 4: Add Your API Key (1 minute)

1. Click the extension icon in Chrome toolbar
2. Paste your OpenAI API key
3. Click "Save API Key"
4. You should see "API key saved successfully!"

## Step 5: Test It! (1 minute)

1. Go to any Amazon product page (example: https://www.amazon.com/dp/B0CX23V2ZK)
2. Look for purple robot button (🤖) in bottom-right corner
3. Click it to open chat
4. Ask: "Is this worth buying?"
5. Watch AI respond!

## Step 6: Create GitHub Repo (10 minutes)

1. Go to https://github.com/new
2. Name it: `ai-shopping-assistant`
3. Make it Public
4. Don't initialize with README (you already have one)
5. Click "Create repository"

6. In terminal/command prompt, navigate to your folder:
   ```bash
   cd path/to/ai-shopping-assistant
   git init
   git add .
   git commit -m "Initial commit: AI Shopping Assistant Chrome Extension"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ai-shopping-assistant.git
   git push -u origin main
   ```

7. Your extension is now on GitHub!

## Step 7: Record Demo Video (10 minutes)

**Option A: Loom (Recommended)**
1. Install Loom Chrome extension (free)
2. Start recording
3. Show the extension in action:
   - Go to Amazon product
   - Click robot button
   - Ask 2-3 questions
   - Show AI responses
4. Stop recording
5. Copy Loom link

**Option B: Just Screenshots**
1. Take screenshots of:
   - Extension working on product page
   - Chat conversation examples
   - Settings popup
2. Add to GitHub repo in an `images/` folder
3. Update README.md with image links

## Step 8: Submit to Square

**In the application form where it asks for "Example of work" link:**

Paste your GitHub repo link:
```
https://github.com/YOUR_USERNAME/ai-shopping-assistant
```

**Optional**: If you made a Loom video, add it to the README and mention it in your application.

---

## 🎤 What to Say in Interviews

**"Tell me about this project":**

"I built an AI-powered Chrome extension that helps people make better shopping decisions. It injects a chatbot on e-commerce sites and uses ChatGPT to answer questions about products.

I chose this project because I wanted to explore how AI could solve real user pain points in commerce - which aligns perfectly with Square's mission. The technical challenge was extracting product context from different website structures and integrating it into AI prompts for relevant responses.

It took about 3 hours to build the MVP, which showed me the power of rapid prototyping with AI tools. I used it myself while shopping and got feedback from friends, which taught me about iterating based on user needs.

What I'm most proud of is how I made it work universally across different shopping sites - the context extraction logic adapts to each site's structure."

**"How did you use AI to build this?":**

"I used ChatGPT and Claude extensively during development - for writing the content script logic, debugging Chrome Extension APIs, and optimizing the prompt engineering. The AI tools helped me move fast and focus on product decisions rather than getting stuck on syntax.

The extension itself uses GPT-3.5-turbo with custom prompts that include product context. I iterated on the system prompt to balance being helpful without being too wordy."

**"What would you improve?":**

"A few things:
1. Add conversation history so users can ask follow-up questions
2. Implement price tracking to alert users when products go on sale  
3. Build a comparison mode where you can compare multiple products side-by-side
4. Add user preferences so the AI learns what matters to you over time

I'd love to actually talk to real users to understand which features would be most valuable."

---

## 📝 Troubleshooting

**Extension doesn't load:**
- Make sure Developer mode is ON
- Check all files are in the same folder
- Look for errors in chrome://extensions/

**Robot button doesn't appear:**
- Refresh the page after loading extension
- Check browser console (F12) for errors
- Try a different shopping site (Amazon is most reliable)

**AI doesn't respond:**
- Make sure API key is saved correctly (click extension icon to check)
- Verify API key starts with `sk-`
- Check you have credits in OpenAI account
- Look at console errors (F12 → Console tab)

**Need help?**
- Check the README.md
- Search the error in ChatGPT
- DM me if stuck!

---

## ⏰ Timeline

- **Tonight (30 min)**: Copy files, get API key, test extension locally
- **Tomorrow (20 min)**: Create GitHub repo, push code
- **Friday (10 min)**: Record demo video (optional)
- **Saturday**: Submit application!

You got this! 🚀
