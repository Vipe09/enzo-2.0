let conversation = [];

function addToMemory(role, content) {
  conversation.push({ role, content });
  if (conversation.length > 10) {
    conversation.shift(); // Rimuove i più vecchi se troppo lunga
  }
}

function getMemory() {
  return conversation;
}

function clearMemory() {
  conversation = [];
}

module.exports = { addToMemory, getMemory, clearMemory };