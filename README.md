# AI Shopping Assistant 🤖

An AI-powered Chrome extension that helps you make smarter purchasing decisions while shopping online. Built with the ChatGPT API to provide intelligent, context-aware shopping assistance.

![Extension Demo](demo.gif)

## 🎯 What It Does

AI Shopping Assistant injects an intelligent chatbot onto any e-commerce product page, allowing you to:

- **Ask questions about products**: "Is this worth the price?", "What are the key features?"
- **Get instant comparisons**: "How does this compare to [competitor]?"
- **Receive personalized recommendations**: "Is this good for beginners?"
- **Make informed decisions**: AI analyzes product details to give you honest insights

## 🚀 Features

- **Universal Compatibility**: Works on Amazon, eBay, Walmart, Target, Best Buy, Etsy, and most e-commerce sites
- **Context-Aware**: Automatically extracts product title, price, and description from the page
- **Clean UI**: Beautiful, non-intrusive floating chat interface
- **Privacy-Focused**: Your API key is stored locally, never on external servers
- **Fast Responses**: Powered by GPT-3.5-turbo for quick, intelligent answers

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI**: OpenAI ChatGPT API (GPT-3.5-turbo)
- **APIs**: Chrome Extension APIs (Manifest V3)
- **Storage**: Chrome local storage for API key management

## 📦 Installation

### For Development/Testing:

1. **Clone this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-shopping-assistant.git
   cd ai-shopping-assistant
   ```

2. **Get an OpenAI API Key**
   - Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Sign in or create an account
   - Click "Create new secret key"
   - Copy the key (starts with `sk-`)

3. **Load the extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the extension folder
   - The extension icon should appear in your toolbar

4. **Configure your API key**
   - Click the extension icon in your toolbar
   - Paste your OpenAI API key
   - Click "Save API Key"

## 🎮 How to Use

1. Navigate to any product page on a shopping website (Amazon, eBay, etc.)
2. Click the purple robot button (🤖) that appears in the bottom-right corner
3. Type your question in the chat box
4. Get instant AI-powered insights!

**Example questions:**
- "Is this a good deal?"
- "What are alternatives to this product?"
- "Is this worth $X?"
- "What should I know before buying?"
- "Compare this to [competitor product]"

## 📂 Project Structure

```
ai-shopping-assistant/
├── manifest.json          # Extension configuration
├── content.js            # Main script that runs on product pages
├── content.css           # Styling for the chat widget
├── background.js         # Service worker for API calls
├── popup.html            # Settings/configuration popup
├── popup.js              # Popup functionality
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

## 🔧 How It Works

1. **Content Script Injection**: When you visit an e-commerce site, `content.js` injects a floating chat widget
2. **Context Extraction**: The extension automatically extracts product information (title, price, description) from the page
3. **AI Processing**: When you ask a question, it's sent to the background script along with product context
4. **ChatGPT Integration**: Background script calls OpenAI's API with your question + product context
5. **Response Display**: AI response is displayed in the chat widget

## 💡 Why I Built This

As someone interested in the intersection of AI and commerce, I wanted to explore how AI could enhance the online shopping experience. This project demonstrates:

- **AI-Native Building**: Rapid prototyping with modern AI tools (built in ~3 hours)
- **Product Thinking**: Identifying a real user pain point (decision paralysis while shopping)
- **Technical Execution**: Integrating APIs, managing state, building intuitive UX
- **User-Centric Design**: Creating a non-intrusive, helpful shopping companion

## 🎓 What I Learned

- Chrome Extension development (Manifest V3)
- Prompt engineering for context-aware AI responses
- Managing API keys securely in browser extensions
- Building floating UI components that work across different websites
- Balancing AI capabilities with user privacy

## 🔒 Privacy & Security

- **Local Storage Only**: Your API key is stored locally in Chrome's secure storage
- **No Data Collection**: This extension doesn't collect or store any user data
- **Direct API Calls**: Communicates directly with OpenAI - no intermediary servers
- **Open Source**: All code is visible and auditable

## 🚀 Future Enhancements

Potential features for v2:
- Price history tracking
- Multi-product comparison view
- Save favorite products with AI notes
- Browser history of AI conversations
- Support for product recommendations based on past searches

## 📝 License

MIT License - feel free to use, modify, and distribute

## 🤝 Contributing

This is a portfolio project, but feedback and suggestions are welcome! Feel free to open an issue or reach out.

## 📧 Contact

Built by Dalton Price
- Email: daltonpricee@gmail.com
- LinkedIn: [Your LinkedIn]
- Portfolio: [Your Portfolio]

---

**Note**: This extension requires an OpenAI API key. Usage costs are based on OpenAI's pricing (typically $0.002 per conversation). You can set usage limits in your OpenAI dashboard.
