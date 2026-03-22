const http = require('http');
const fs = require ('fs');
const path = require('path');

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
        renderError404(res);
}).listen(8000);

async function renderHome(res){
    checkPost();
    const posts = getPosts("/post");
}

function renderAdmin(res){

}

function renderPost(url, res){

}

function renderError404(res){
    //Render a error message if no page is found in the path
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

function checkPost()
{
    //Checks if there is a post folder. If not, creates it
    try
    {
        if(!fs.existsSync("/post"))
        {
            fs.mkdirSync("/post");
        }
    }
    catch(err)
    {
        console.error(err);
    }
}

function getPosts(folder)
{
    //Array with the posts path
    const paths = fs.readdirSync(folder).map(post => {
        return path.join(folder, post);
    });
    
    //Get the json data from each file
    const posts = paths.map(post => {
        const data = fs.readFileSync(post, "utf-8");
        return JSON.parse(data);
    });

    return posts;
}