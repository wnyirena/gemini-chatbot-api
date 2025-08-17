document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  const chatHistory = [];

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) {
      return;
    }

    appendMessage('user', userMessage);
    chatHistory.push({ role: 'user', content: userMessage });
    userInput.value = '';

    const thinkingMessage = appendMessage('model', 'Thinking...');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: chatHistory,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server.');
      }

      const result = await response.json();

      if (result.response) {
        thinkingMessage.textContent = result.response;
        chatHistory.push({ role: 'model', content: result.response });
      } else {
        thinkingMessage.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error:', error);
      thinkingMessage.textContent = 'Failed to get response from server.';
    }
  });

  function appendMessage(role, content) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', role);
    messageElement.textContent = content;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
  }
});
