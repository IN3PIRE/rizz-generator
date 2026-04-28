const http = require('http');
const url = require('url');

const rizzLines = {
  smooth: [
    "Are you a magician? Because whenever I look at you, everyone else disappears.",
    "Do you have a map? I keep getting lost in your eyes.",
    "Is your name Google? Because you have everything I've been searching for."
  ],
  funny: [
    "Are you French? Because Eiffel for you.",
    "Do you like raisins? How do you feel about a date?",
    "Are you a parking ticket? Because you've got 'fine' written all over you."
  ],
  bold: [
    "Excuse me, but I think you dropped something: my jaw.",
    "I must be a snowflake, because I've fallen for you.",
    "Are you a time traveler? Because I see you in my future."
  ],
  wholesome: [
    "Your smile lights up the room like sunshine after rain.",
    "You make my heart feel full just by being here.",
    "Being around you feels like coming home."
  ]
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  if (pathname === '/rizz') {
    const category = parsedUrl.query.category || 'smooth';
    const categoryLines = rizzLines[category] || rizzLines.smooth;
    const randomLine = categoryLines[Math.floor(Math.random() * categoryLines.length)];
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ line: randomLine, category }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Rizz generator running on port ${PORT}`);
});