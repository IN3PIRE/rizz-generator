const http = require('http');
const url = require('url');

const rizzLines = {
 smooth: [
 "Are you a magician? Because whenever I look at you, everyone else disappears.",
 "Do you have a map? I keep getting lost in your eyes.",
 "Is your name Google? Because you have everything I've been searching for.",
 "If you were a vegetable, you'd be a cute-cumber.",
 "Do you have a Band-Aid? I just scraped my knee falling for you.",
 "Are you a camera? Because every time I look at you, I smile.",
 "Is your name Wi-Fi? Because I'm feeling a connection.",
 "If you were a fruit, you'd be a fine-apple.",
 "Are you a bank loan? Because you have my interest.",
 "Do you believe in love at first sight, or should I walk by again?",
 "Are you a parking ticket? Because you've got 'fine' written all over you.",
 "If beauty were time, you'd be an eternity.",
 "Are you made of copper and tellurium? Because you're Cu-Te.",
 "Do you have a sunburn, or are you always this hot?",
 "Is your dad a boxer? Because you're a knockout!",
 "If you were a triangle, you'd be acute one.",
 "Are you a 90-degree angle? Because you're looking right.",
 "Are you a star? Because your beauty lights up the night.",
 "If you were words on a page, you'd be the fine print.",
 "Are you a tower? Because Eiffel for you."
 ],
 funny: [
 "Are you French? Because Eiffel for you.",
 "Do you like raisins? How do you feel about a date?",
 "Are you a parking ticket? Because you've got 'fine' written all over you.",
 "Are you a beaver? Because daaaaam.",
 "Do you have a name, or can I call you mine?",
 "Are you a light bulb? Because you brighten up my day.",
 "Is your name Chapstick? Because you're da balm.",
 "Are you a magician? Because whenever I look at you, everyone else disappears... into thin air!",
 "Do you like Star Wars? Because Yoda one for me.",
 "Are you a cat? Because you're purrrrfect.",
 "If you were a burger at McDonald's, you'd be the McGorgeous.",
 "Are you a campfire? Because you're hot and I want s'more.",
 "Do you have a map? I keep getting lost in your eyes... and it's embarrassing.",
 "Are you a time traveler? Because I see you in my future... and it's bright!",
 "Is your dad a baker? Because you're a cutie pie.",
 "Are you a loan? Because you have my interest... and it's compounding.",
 "Do you like vegetables? Because I love you from my head tomatoes.",
 "Are you an orphanage? Because I want to give you kids.",
 "Is your name Netflix? Because I could watch you for hours.",
 "Are you a keyboard? Because you're just my type."
 ],
 bold: [
 "Excuse me, but I think you dropped something: my jaw.",
 "I must be a snowflake, because I've fallen for you.",
 "Are you a time traveler? Because I see you in my future.",
 "I must be lost because heaven is a long way from here.",
 "Kiss me if I'm wrong, but dinosaurs still exist, right?",
 "Do you have a twin? Because you're the only ten I see.",
 "I'm not a photographer, but I can picture us together.",
 "Are you a volcano? Because I lava you.",
 "You must be tired because you've been running through my mind all day.",
 "I'm writing a term paper on the finer things in life, and I was wondering if I could interview you.",
 "Are you a drill sergeant? Because you have my privates standing at attention.",
 "Do you have a mirror in your pocket? Because I can see myself in your pants.",
 "Are you my appendix? Because I have a funny feeling in my stomach that makes me feel like I should take you out.",
 "Are you a thief? Because you stole my heart... and I'm pressing charges.",
 "I must be a raindrop, because I'm falling for you hard.",
 "Are you a fire alarm? Because you're really loud and annoying... just kidding, you're smoking hot.",
 "Do you work at NASA? Because your beauty is out of this world.",
 "Are you a mortgage? Because you have my interest for the next 30 years.",
 "Is your name Gillette? Because you're the best a man can get.",
 "Are you a hurricane? Because you're blowing me away."
 ],
 wholesome: [
 "Your smile lights up the room like sunshine after rain.",
 "You make my heart feel full just by being here.",
 "Being around you feels like coming home.",
 "Your laugh is my favorite sound in the world.",
 "You make ordinary moments feel magical.",
 "The world is brighter with you in it.",
 "You have a way of making everyone feel special.",
 "Your kindness is a gift to everyone who knows you.",
 "You make my soul happy.",
 "Being with you feels like a warm hug.",
 "You make my heart smile.",
 "Your presence is a present.",
 "You make life more beautiful just by existing.",
 "You have the most beautiful heart I've ever known.",
 "You make me want to be a better person.",
 "Your happiness is contagious.",
 "You make my world a better place.",
 "You have a beautiful soul that shines through.",
 "You make every day feel like a gift.",
 "You are exactly what I needed in my life, even when I didn't know it."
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