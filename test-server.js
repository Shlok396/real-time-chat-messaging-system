import { createServer } from "http";

const PORT = 5000;

const server = createServer((req, res) => {
	res.writeHead(200, { "Content-Type": "text/plain" });
	res.end("OK");
});

server.listen(PORT, () => console.log("Test server running on", PORT));
