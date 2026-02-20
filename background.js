// Background service worker for API calls

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'chat') {
    handleChatRequest(request.message, request.context)
      .then(response => sendResponse(response))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep the message channel open for async response
  }
  
  if (request.action === 'saveApiKey') {
    chrome.storage.local.set({ openaiApiKey: request.apiKey }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'getApiKey') {
    chrome.storage.local.get(['openaiApiKey'], (result) => {
      sendResponse({ apiKey: result.openaiApiKey || '' });
    });
    return true;
  }
});

async function handleChatRequest(userMessage, context) {
  try {
    // Get API key from storage
    const result = await chrome.storage.local.get(['openaiApiKey']);
    const apiKey = result.openaiApiKey;
    
    if (!apiKey) {
      return {
        success: false,
        message: 'Please add your OpenAI API key in the extension popup.'
      };
    }
    
    // Prepare the system prompt with context
    const systemPrompt = `You are a helpful shopping assistant. The user is currently viewing a product page with the following details:
    
Product: ${context.title}
Price: ${context.price}
Description: ${context.description}
URL: ${context.url}

Help the user make informed purchasing decisions. You can:
- Answer questions about the product
- Suggest alternatives or comparisons
- Provide insights about value, quality, or features
- Help them determine if it's worth buying

Keep responses concise (2-3 sentences) and helpful.`;

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'API request failed');
    }
    
    const data = await response.json();
    const aiMessage = data.choices[0].message.content;
    
    return {
      success: true,
      message: aiMessage
    };
    
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    return {
      success: false,
      message: `Error: ${error.message}`
    };
  }
}
