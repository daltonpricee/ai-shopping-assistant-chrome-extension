// Popup script for settings

document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveBtn = document.getElementById('saveBtn');
  const status = document.getElementById('status');
  
  // Load saved API key
  chrome.runtime.sendMessage({ action: 'getApiKey' }, (response) => {
    if (response.apiKey) {
      apiKeyInput.value = response.apiKey;
    }
  });
  
  // Save API key
  saveBtn.addEventListener('click', () => {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
      showStatus('Please enter an API key', 'error');
      return;
    }
    
    if (!apiKey.startsWith('sk-')) {
      showStatus('Invalid API key format', 'error');
      return;
    }
    
    chrome.runtime.sendMessage({
      action: 'saveApiKey',
      apiKey: apiKey
    }, (response) => {
      if (response.success) {
        showStatus('API key saved successfully! ✓', 'success');
      } else {
        showStatus('Failed to save API key', 'error');
      }
    });
  });
  
  function showStatus(message, type) {
    status.textContent = message;
    status.className = 'status ' + type;
    
    if (type === 'success') {
      setTimeout(() => {
        status.style.display = 'none';
      }, 3000);
    }
  }
});
