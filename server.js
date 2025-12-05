import http from 'http';
import fs from 'fs'
import path from 'path';
import querystring from 'querystring';

const __dirname = path.resolve()

const server = http.createServer((req, res)=>{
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

    // Handle POST /add_todo (Create Todo)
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

            const filePath = path.join(__dirname, 'data', 'todos.json')
            let todos = []
            try {
                const fileData = fs.readFileSync(filePath, 'utf8')
                todos = JSON.parse(fileData)
            }catch(err){
                console.error(err)
            }

            todos.push({
                id: Date.now(),
                text: newTodo
            })

            fs.writeFileSync(filePath, JSON.stringify(todos, null, 2))
            console.log("Saved Todo:", newTodo);
            // Send response back to browser
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Todo added successfully!");
        });

        return;
    }

    res.writeHead(404)
    res.end("Page not found")
})

server.listen(3000, ()=>{console.log('Server is running on port 3000')})