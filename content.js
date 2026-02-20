// Content script that runs on all e-commerce pages
console.log('AI Shopping Assistant loaded');

let chatWidget = null;
let isOpen = false;

// Create the floating chat widget
function createChatWidget() {
  if (chatWidget) return;

  chatWidget = document.createElement('div');
  chatWidget.id = 'ai-shopping-assistant';
  chatWidget.innerHTML = `
    <div class="assistant-header">
      <span>🤖 AI Shopping Assistant</span>
      <button id="close-assistant">✕</button>
    </div>
    <div class="assistant-messages" id="messages">
      <div class="assistant-message">
        Hi! I'm your AI shopping assistant. Ask me anything about this product, compare prices, or get recommendations!
      </div>
    </div>
    <div class="assistant-input-container">
      <input type="text" id="user-input" placeholder="Ask about this product..." />
      <button id="send-btn">Send</button>
    </div>
  `;
  
  document.body.appendChild(chatWidget);
  
  // Add event listeners
  document.getElementById('close-assistant').addEventListener('click', toggleWidget);
  document.getElementById('send-btn').addEventListener('click', sendMessage);
  document.getElementById('user-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

// Create floating action button
function createFloatingButton() {
  const fab = document.createElement('button');
  fab.id = 'ai-assistant-fab';
  fab.innerHTML = '🤖';
  fab.title = 'Open AI Shopping Assistant';
  fab.addEventListener('click', toggleWidget);
  document.body.appendChild(fab);
}

function toggleWidget() {
  if (!chatWidget) {
    createChatWidget();
  }
  
  isOpen = !isOpen;
  chatWidget.style.display = isOpen ? 'flex' : 'none';
  
  const fab = document.getElementById('ai-assistant-fab');
  if (fab) {
    fab.style.display = isOpen ? 'none' : 'flex';
  }
}

async function sendMessage() {
  const input = document.getElementById('user-input');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Add user message to chat
  addMessageToChat(message, 'user');
  input.value = '';
  
  // Show loading
  addMessageToChat('Thinking...', 'assistant', true);
  
  try {
    // Get page context
    const pageContext = getPageContext();
    
    // Send to background script to call ChatGPT API
    const response = await chrome.runtime.sendMessage({
      action: 'chat',
      message: message,
      context: pageContext
    });
    
    // Remove loading message
    removeLoadingMessage();
    
    if (response.success) {
      addMessageToChat(response.message, 'assistant');
    } else {
      addMessageToChat('Sorry, I encountered an error. Please make sure you\'ve added your OpenAI API key in the extension popup.', 'assistant');
    }
  } catch (error) {
    removeLoadingMessage();
    addMessageToChat('Error: Could not connect to AI service.', 'assistant');
  }
}

function addMessageToChat(text, sender, isLoading = false) {
  const messagesDiv = document.getElementById('messages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `${sender}-message`;
  if (isLoading) messageDiv.id = 'loading-message';
  messageDiv.textContent = text;
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function removeLoadingMessage() {
  const loading = document.getElementById('loading-message');
  if (loading) loading.remove();
}

function getPageContext() {
  // Extract product information from the page
  const title = document.querySelector('h1')?.textContent || 
                document.querySelector('[data-testid="product-title"]')?.textContent ||
                document.title;
  
  const price = document.querySelector('[class*="price"]')?.textContent ||
                document.querySelector('[data-testid="price"]')?.textContent ||
                'Price not found';
  
  const description = document.querySelector('[class*="description"]')?.textContent?.substring(0, 500) ||
                      document.querySelector('meta[name="description"]')?.content ||
                      'No description available';
  
  return {
    url: window.location.href,
    title: title.substring(0, 200),
    price: price.substring(0, 50),
    description: description
  };
}

// Initialize
createFloatingButton();
