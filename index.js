const http = require('http');
const fs = require ('fs');

const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/html; charset='utf-8'"})
    const url = req.url;

    if(url === "/")
        renderHome(res);

    else if(url.startsWith('/post'))
        renderPost(url, res);

    else if(url === "/admin")
        renderAdmin(res); 

    else
    {
        renderError404(res);
    }
});

function renderHome(res){
    
}

function renderAdmin(res){

}

function renderPost(url, res){
    
}

function renderError404(res){
    res.writeHead(404, {"Content-Type": "text/html; charset=utf-8"});
    res.end(`
        <!DOCTYPE html>
            <html lang="pt-br">
            <head>
                <meta charset = "utf-8">
                <title>404 - Page not found</title>
            </head>
            <body>
                <h1>Page Not found</h1>
                <p>Error 404</p>
            </body>
            </html>
        `);
}

server.listen(8000);