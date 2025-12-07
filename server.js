import http from 'http';
import fs from 'fs'
import path from 'path';
import querystring from 'querystring';

const __dirname = path.resolve()

const server = http.createServer((req, res)=>{

    // ----------------------------------------------------
    // 1️⃣ STATIC FILE HANDLER  (for /public/todos.js etc.)
    // ----------------------------------------------------

    if(req.url.startsWith('/public/')){
        const filePath = path.join(__dirname, req.url)
        fs.readFile(filePath, 'utf8', (err, data)=>{
            if(err){
                res.writeHead(404, {'Content-Type': 'text/plain'});
                return res.end("File not found");
            }
            // MIME types
            let contentType = "text/plain";
            if (req.url.endsWith(".js")) contentType = "text/javascript";
            if (req.url.endsWith(".css")) contentType = "text/css";

            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        })
        return;
    }

    // ----------------------------------------------------
    // 2️⃣ HOME ROUTE
    // ----------------------------------------------------

    if (req.url === '/' && req.method === 'GET'){

        const filePath = path.join(__dirname, 'views','index.html')

        fs.readFile(filePath,(err, data)=>{
            if(err) {
                res.writeHead(500, {'Content-Type':'text/plain'});
                res.end("error loading html file")
            }

            res.writeHead(200, {'Content-Type':'text/html'})
            res.end(data)
        })
        return;

    }

    // ----------------------------------------------------
    //  3️⃣Handle Post create todo
    // ----------------------------------------------------

    if (req.url === '/add_todo' && req.method === 'POST') {
        let body = "";

        // collect incoming data chunks
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // when all data has arrived
        req.on('end', () => {
            const parsed = querystring.parse(body);
            const newTodo = parsed.todo;

            console.log("New Todo:", newTodo);

            const filePath = path.join(__dirname, 'data', 'todos.json');

            // Read file asynchronously
            fs.readFile(filePath, 'utf8', (err, fileData) => {
                let todos = [];

                if (!err) {
                    try {
                        todos = JSON.parse(fileData);
                    } catch (parseError) {
                        console.error("JSON parse error:", parseError);
                    }
                }

                // Add new todo
                todos.push({
                    id: Date.now(),
                    text: newTodo
                });

                // Save updated todos
                fs.writeFile(filePath, JSON.stringify(todos, null, 2), (err) => {
                    if (err) {
                        console.error("Write error:", err);
                        res.writeHead(500);
                        return res.end("Server error");
                    }

                    console.log("Saved Todo:", newTodo);

                    // Send response back to browser
                    res.writeHead(200, { "Content-Type": "text/plain" });
                    res.end("Todo added successfully!");
                });
            });
        });

        return;
    }

    // ----------------------------------------------------
    // 4️⃣ Create todos APIs and getting the todos from the json file
    // ----------------------------------------------------

    if (req.url === '/todos' && req.method === 'GET') {
        const filePath = path.join(__dirname, 'data', 'todos.json');

        fs.readFile(filePath, 'utf8', (err, data) => {
            let todos = [];

            if (!err) {
                try {
                    todos = JSON.parse(data); // <-- use 'data'
                } catch (parseError) {
                    console.error("JSON parse error:", parseError);
                }
            }

            // Send JSON response to browser
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(todos));
        });

        return;
    }

    // ----------------------------------------------------
    // 5️⃣ route to display the todos
    // ----------------------------------------------------

    if(req.url === '/todosList' && req.method === 'GET'){
        console.log(req.url)
        console.log(req.method)
        const filePath = path.join(__dirname, 'views', 'todos.html')
        fs.readFile(filePath, 'utf8', (err, html)=>{
            if(err){
                res.writeHead(500, {'Content-Type':'text/plain'});
                res.end("Error loading html file")
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(html)
        })
        return
    }


    res.end("Page not found")
})

server.listen(3000, ()=>{console.log('Server is running on port 3000')})