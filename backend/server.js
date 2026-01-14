const express = require('express');
const cors = require('cors');
const faqs = require('./data/faqs.json');


const app = express();
app.use(cors());
app.use(express.json());


app.post('/chat', (req, res) => {
const userMessage = req.body.message.toLowerCase();


let response = "Sorry, I couldn't understand your question. Please contact the office.";


for (let faq of faqs) {
for (let keyword of faq.keywords) {
if (userMessage.includes(keyword)) {
response = faq.answer;
return res.json({ reply: response });
}
}
}

res.json({ reply: response });
});


app.listen(3000, () => {
console.log('Server running on http://localhost:3000');
});