// Simplified Chat App

class SimpleChatApp {
    constructor() {
        this.messages = this.loadMessages();
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.messageList = document.getElementById('messageList');

        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.renderMessages();
    }

    sendMessage() {
        const message = this.messageInput.value;
        if (message) {
            this.messages.push(message);
            this.saveMessages();
            this.renderMessages();
            this.messageInput.value = '';
        }
    }

    loadMessages() {
        const storedMessages = localStorage.getItem('messages');
        return storedMessages ? JSON.parse(storedMessages) : [];
    }

    saveMessages() {
        localStorage.setItem('messages', JSON.stringify(this.messages));
    }

    renderMessages() {
        this.messageList.innerHTML = '';
        this.messages.forEach((msg) => {
            const li = document.createElement('li');
            li.textContent = msg;
            this.messageList.appendChild(li);
        });
    }
}

// Initialize the chat app
const chatApp = new SimpleChatApp();