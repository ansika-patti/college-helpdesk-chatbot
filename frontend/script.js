async function sendMessage() {
const input = document.getElementById('message');
const chat = document.getElementById('chat');


const userText = input.value;
if (!userText) return;


chat.innerHTML += `<p><b>You:</b> ${userText}</p>`;
input.value = '';


const response = await fetch('http://localhost:3000/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: userText })
});


const data = await response.json();
chat.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
}