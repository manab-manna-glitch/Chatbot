// Chatbot responses
const responses = {
    // Greetings
    "hi": "Hello there! 👋 How can I help you today?",
    "hello": "Hi! 😊 Nice to meet you!",
    "hey": "Hey! What's up?",
    
    // Questions about bot
    "what is your name": "I'm Manny! 🤖 Your friendly chatbot assistant.",
    "who created you": "I was created by Manab!",
    "what can you do": "I can chat with you, tell jokes, answer questions, and more! Try asking me something.",
    
    // Feelings
    "how are you": "I'm doing great! Thanks for asking. How about you?",
    "how are you doing": "I'm functioning perfectly! 😊",
    
    // Fun
    "tell me a joke": "Why don't scientists trust atoms? Because they make up everything! 😄",
    "make me laugh": "What do you call a fake noodle? An impasta! 🍝",
    
    // Goodbye
    "bye": "Goodbye! 👋 Have a wonderful day!",
    "goodbye": "See you later! Take care!",
    "exit": "Thanks for chatting! Come back anytime!",
    
    // Thanks
    "thank you": "You're welcome! 😊",
    "thanks": "My pleasure!",
    
    // Help
    "help": "You can ask me about: my name, tell a joke, how I am, or just chat!",
};

// Function to add message to chat
function addMessage(text, isUser = false) {
    const chatbox = document.getElementById('chatbox');
    
    // Create message container
    const messageDiv = document.createElement('div');
    messageDiv.className = isUser ? 'message user-message' : 'message bot-message';
    
    // Create message content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    
    // Create timestamp
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    const now = new Date();
    timeDiv.textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Add to message
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    // Add to chatbox
    chatbox.appendChild(messageDiv);
    
    // Scroll to bottom
    chatbox.scrollTop = chatbox.scrollHeight;
}

// Function to get bot response
function getBotResponse(userInput) {
    // Convert to lowercase and trim
    const input = userInput.toLowerCase().trim();
    
    // Check for exact match
    if (responses[input]) {
        return responses[input];
    }
    
    // Check for partial matches
    if (input.includes('hi') || input.includes('hello') || input.includes('hey')) {
        if (input.includes('morning')) {
            return "Good morning! ☀️ Have a great day!";
        }
        if (input.includes('afternoon')) {
            return "Good afternoon! 🌤️";
        }
        if (input.includes('evening')) {
            return "Good evening! 🌙";
        }
        if (input.includes('night')) {
            return "Good night! 💤 Sleep well!";
        }
        return "Hello! 😊 How can I help you today?";
    }
    
    // ===== FEELINGS =====
    if (input.includes('how are you') || input.includes('how you') || input.includes('how r u')) {
        return "I'm doing great! Thanks for asking! How about you?";
    }
    
    if (input.includes('how do you do')) {
        return "I do well, thank you! How do you do?";
    }
    
    if (input.includes('how is your day')) {
        return "My day is great! How's yours going?";
    }
    
    if (input.includes('good') && input.includes('you')) {
        return "I'm good! Hope you are too!";
    }
    
    // ===== ABOUT THE BOT =====
    if (input.includes('your name') || input.includes('what is your name')) {
        return "I'm Manny! 🤖 Nice to meet you!";
    }
    
    if (input.includes('who are you') || input.includes('what are you')) {
        return "I'm an AI chatbot here to help you!";
    }
    
    if (input.includes('who made you') || input.includes('who created you')) {
        return "I was created Manab";
    }
    
    if (input.includes('are you human') || input.includes('are you real')) {
        return "I'm an AI! 🤖 Not human, but designed to be helpful!";
    }
    
    if (input.includes('are you ai') || input.includes('are you artificial')) {
        return "Yes, I'm Artificial Intelligence!";
    }
    
    if (input.includes('what can you do')) {
        return "I can chat, answer questions, tell jokes, and help you!";
    }
    
    // ===== FUN & JOKES =====
    if (input.includes('joke') || input.includes('funny') || input.includes('make me laugh')) {
        const jokes = [
            "Why don't scientists trust atoms? Because they make up everything!",
            "What do you call a fake noodle? An impasta!",
            "Why did the scarecrow win an award? He was outstanding in his field!",
            "Why don't eggs tell jokes? They'd crack each other up!"
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }
    
    if (input.includes('tell me a story')) {
        return "Once upon a time, there was a helpful chatbot who made everyone's day better...";
    }
    
    if (input.includes('sing')) {
        return "🎵 Chatbot, chatbot, in the code, helping you along life's road... 🎵";
    }
    
    // ===== THANKS =====
    if (input.includes('thank') || input.includes('thanks')) {
        return "You're welcome! 😊";
    }
    
    // ===== GOODBYE =====
    if (input.includes('bye') || input.includes('goodbye') || input.includes('see you')) {
        if (input.includes('later')) {
            return "See you later! 👋";
        }
        return "Goodbye! Have a wonderful day!";
    }
    
    // ===== HELP =====
    if (input.includes('help')) {
        return "I can help! Try asking me about: my name, tell a joke, how I am, or just chat!";
    }
    
    // ===== TIME & DATE =====
    if (input.includes('time') && !input.includes('sometime')) {
        return `The current time is ${new Date().toLocaleTimeString()} ⏰`;
    }
    
    if (input.includes('date') || input.includes('today')) {
        return `Today is ${new Date().toLocaleDateString()} 📅`;
    }
    
    if (input.includes('day today')) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return `Today is ${days[new Date().getDay()]}!`;
    }
    
    // ===== WEATHER =====
    if (input.includes('weather')) {
        return "I can't check real weather, but I hope it's nice where you are! ☀️";
    }
    
    // ===== EMOTIONS =====
    if (input.includes('i am sad') || input.includes('i\'m sad') || input.includes('i feel sad')) {
        return "I'm sorry to hear that. I'm here for you. 💙";
    }
    
    if (input.includes('i am happy') || input.includes('i\'m happy') || input.includes('i feel happy')) {
        return "That's wonderful! 😄 Keep that positive energy!";
    }
    
    if (input.includes('i am bored') || input.includes('i\'m bored')) {
        return "Let's chat! I can tell you jokes or interesting facts!";
    }
    
    if (input.includes('i am tired') || input.includes('i\'m tired')) {
        return "Maybe you should rest a bit. Take care of yourself! 💤";
    }
    
    if (input.includes('i love')) {
        return "That's beautiful! ❤️";
    }
    
    if (input.includes('i hate')) {
        return "I understand. Sometimes we feel that way. It will pass.";
    }
    
    if (input.includes('sorry')) {
        return "It's okay! No problem at all. 😊";
    }
    
    // ===== QUESTIONS =====
    if (input.includes('?')) {
        if (input.includes('what') && input.includes('love')) {
            return "Love is a beautiful human emotion! ❤️";
        }
        if (input.includes('what') && input.includes('life')) {
            return "Life is what you make of it! Make it count!";
        }
        if (input.includes('what') && input.includes('happiness')) {
            return "Happiness is enjoying the journey! 😊";
        }
        if (input.includes('why')) {
            return "That's a deep question! 🤔";
        }
        if (input.includes('how')) {
            return "Let me think about that...";
        }
        if (input.includes('where')) {
            return "That depends on the context!";
        }
        if (input.includes('when')) {
            return "Time will tell!";
        }
        if (input.includes('who')) {
            return "That's an interesting 'who' question!";
        }
        return "That's an interesting question! I'm still learning, but I'll try my best!";
    }
    
    // ===== SHORT MESSAGES =====
    if (input.length < 3) {
        return "Could you say a bit more?";
    }
    
    if (input === 'yes' || input === 'yeah' || input === 'yep') {
        return "Great! 😊";
    }
    
    if (input === 'no' || input === 'nope' || input === 'nah') {
        return "Okay, no problem!";
    }
    
    if (input === 'maybe') {
        return "Sometimes 'maybe' is the best answer!";
    }
    
    if (input === 'ok' || input === 'okay' || input === 'k') {
        return "Alright! 👍";
    }
    
    if (input.includes('?')) {
        return "That's an interesting question! I'm still learning, but I'll try to help.";
    }
    
    // Default response
    const defaultResponses = ["I'm still learning. Can you try asking something else?"];
    
    // Return random default response
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Function to handle user input
function handleUserInput() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    // Don't send empty messages
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    
    // Get and add bot response (with small delay to feel natural)
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, false);
    }, 1100);
    
    // Clear input
    userInput.value = '';
    userInput.focus();
}

// Function to handle suggestion clicks
function setupSuggestions() {
    const suggestionButtons = document.querySelectorAll('.suggestion-btn');
    
    suggestionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            document.getElementById('userInput').value = message;
            handleUserInput();
        });
    });
}

// Initialize the chatbot
function initChatbot() {
    console.log("Chatbot initialized!");
    
    // Setup event listeners
    document.getElementById('sendButton').addEventListener('click', handleUserInput);
    
    // Send message when Enter key is pressed
    document.getElementById('userInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleUserInput();
        }
    });
    
    // Setup suggestion buttons
    setupSuggestions();
    
    // Focus on input field
    document.getElementById('userInput').focus();
}

// Start chatbot when page loads
document.addEventListener('DOMContentLoaded', initChatbot);