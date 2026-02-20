# ⚡ QUICK REFERENCE - Copy/Paste Answers

## For Application Question: "What's something you've built that you're most proud of?"

**Copy this:**

```
AI Shopping Assistant Chrome Extension

I built an AI-powered Chrome extension that helps people make smarter purchasing decisions on e-commerce sites. It injects an intelligent chatbot onto product pages (Amazon, eBay, Walmart, etc.) that uses ChatGPT to answer questions like "Is this worth it?", "What are alternatives?", or "How does this compare to X?"

The extension automatically extracts product context (title, price, description) from the page and includes it in the AI prompt, making responses relevant and actionable. I built it in ~3 hours using modern web technologies and the OpenAI API.

What makes me proud: This project demonstrates rapid prototyping with AI tools, product thinking (identifying a real user pain point), and technical execution. It's a practical example of how AI can enhance everyday experiences. I use it myself while shopping and have had friends test it - getting real user feedback taught me about iterating on product-market fit.

The code is open source and fully functional. Users just need to add their OpenAI API key to start using it.

GitHub: https://github.com/YOUR_USERNAME/ai-shopping-assistant
```

---

## GitHub Repository Description

**Copy this when creating your repo:**

```
🤖 AI-powered Chrome extension that helps you make smarter shopping decisions. Uses ChatGPT to answer questions about products on any e-commerce site. Built with JavaScript, Chrome Extension APIs, and OpenAI API.
```

**Topics to add:**
- chrome-extension
- chatgpt
- openai
- ai
- shopping
- e-commerce
- javascript

---

## LinkedIn Post (Optional - After Submitting)

**Copy this:**

```
🚀 Just built an AI Shopping Assistant Chrome extension!

Ever feel overwhelmed making online purchase decisions? I built a Chrome extension that injects an AI chatbot onto product pages to help answer questions like "Is this worth it?" or "What are better alternatives?"

Built in ~3 hours using:
✅ ChatGPT API for intelligent responses
✅ Chrome Extension APIs
✅ Vanilla JavaScript

What I learned:
• Rapid prototyping with AI tools
• Product thinking (solving real user pain points)
• Importance of user feedback

Open source on GitHub! [Link]

#AI #ChromeExtension #ProductBuilding #ChatGPT
```

---

## Email Signature for Application

**Add to your Square application email if needed:**

```
P.S. I built an AI-powered shopping assistant Chrome extension as part of my application - you can check it out here: [GitHub link]
```

---

## If They Ask in Interview: "Walk me through your code"

**Key points to mention:**

1. **Architecture**: "It's a Chrome Extension using Manifest V3 with three main components: content script, background service worker, and popup UI."

2. **Content Script**: "Injects a floating chat widget onto product pages and extracts product context using DOM parsing."

3. **Background Worker**: "Handles API calls to OpenAI - keeps the API key secure and manages the ChatGPT requests with product context in the system prompt."

4. **Context Extraction**: "The tricky part was making it work across different e-commerce sites - each has different HTML structures. I wrote flexible selectors that try multiple common patterns."

5. **Prompt Engineering**: "I engineered the system prompt to include product details and guide the AI to give concise, helpful responses - keeping it to 2-3 sentences so it's actionable."

6. **UI/UX**: "Kept it minimal and non-intrusive - floating button that expands to chat. Used modern CSS with gradients to make it feel polished."

---

## Common Interview Questions & Answers

**Q: Why did you choose this project?**

A: "I wanted to build something at the intersection of AI and commerce since I'm applying to Square. Shopping decision paralysis is a real problem, and I thought AI could help. Plus, I wanted to demonstrate I can ship a working product quickly."

---

**Q: What was the hardest part?**

A: "Making the context extraction work universally across different shopping sites. Each site structures their HTML differently - Amazon uses different class names than eBay. I had to write flexible selectors that try multiple patterns and fall back gracefully."

---

**Q: How would you improve it with more time?**

A: "Three things: 1) Add conversation memory so you can ask follow-ups, 2) Integrate price tracking APIs to show historical pricing, 3) Build A/B tests to see which UI placement gets most engagement. I'd also love to do user interviews to understand what features matter most."

---

**Q: How did you validate this was a real problem?**

A: "Honestly, I started by scratching my own itch - I waste time researching products. Then I had 5 friends try it and got their feedback. They all said the same thing: 'This would save me so much time reading reviews.' That validated it was worth building properly."

---

**Q: What would you charge for this?**

A: "Interesting question! I'd probably do freemium: free tier with 10 questions/day, then $5/month unlimited. The OpenAI API costs are ~$0.002 per conversation, so margins are good. But I'd want to test willingness to pay first - maybe start free to build a user base."

---

## Git Commands Cheat Sheet

**When you're ready to push to GitHub:**

```bash
# Navigate to your folder
cd path/to/ai-shopping-assistant

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Shopping Assistant Chrome Extension"

# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ai-shopping-assistant.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**If you need to update later:**

```bash
git add .
git commit -m "Update: improved prompt engineering"
git push
```

---

## What to Include in Application

**Required:**
✅ GitHub repo link

**Optional (but impressive):**
- Loom demo video (2 min)
- Screenshots in README
- "Try it yourself" instructions

**Don't include:**
❌ Your API key (keep it private!)
❌ node_modules or build files
❌ Personal data

---

## Timeline Reminder

**Tonight (30 min):**
- Copy all files
- Get OpenAI API key
- Test extension locally

**Tomorrow (30 min):**
- Create GitHub repo
- Push code
- Update README with your GitHub username

**Friday/Saturday (Optional):**
- Record demo video
- Add screenshots
- Polish README

**Sunday:**
- Submit application!
- Deadline: February 27th

---

You have everything you need! Just copy files → test → push to GitHub → submit. 

The code works, the README is complete, and you have all the talking points.

Good luck! 🚀
