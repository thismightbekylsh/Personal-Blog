const http = require('http');
const fs = require ('fs');
const path = require('path');
const auth = require('./auth.js');

const server = http.createServer((req, res) => {
    checkPost();
    const url = req.url;

    if(url === "/")
        renderHome(res);

    else if(url.startsWith('/article'))
        renderArticle(url, res);

    else if(url === "/admin")
        renderAdmin(res, req); 

    else
        renderError404(res);
}).listen(8000);

async function renderHome(res){
    res.writeHead(200, {"Content-Type": "text/html; charset='utf-8'"});
    const posts = getPosts();

    res.write(`
        <html lang="pt-br">
        <head>
            <meta charset='utf-8'>
            <title>Home</title>
            <style>
                p{
                    font-size: 1.2em;
                }
                span{
                    padding-left: 50px;
                    color: grey;
                }  
            </style
        </head>
        <body>
            <header><h1>Personal Blog</h1></header>
        `);
    posts.forEach((post, index) => {
        res.write(`
                <p>
                <a href = "article/${index}">${post.title}<a>
                <span>${post.created_At}</span>
                </p>
            `);
    })
    
    res.end(`</body></html>`);
}

function renderAdmin(res, req){
    const credentials = auth.authAdmin(auth.decodeCredentials(req));

    if (!credentials)
    {
        return auth.send401(res);
    }

    res.writeHead(200, {"Content-Type" : "text/html; charset='utf-8'"});
    
    const posts = getPosts();

    res.write(`
        <html lang="pt-br">
        <head>
            <meta charset='utf-8'>
            <title>Home</title>
            <style>
                p{
                    font-size: 1.2em;
                }
            </style
        </head>
        <body>
            <header><h1>Personal Blog - Admin page</h1></header>
        `);
    posts.forEach((post, index) => {
        res.write(`
                <p>
                <a href = "article/${index}">${post.title}</a>
                <button onclick = "editPost(${index})")>Edit</button>
                <button onclick = "removePost(${index})">Remove</button>
                </p>'
            `);
    })
    
    res.end(`</body></html>`);
    
}

function renderArticle(url, res){
    res.writeHead(200, {"Content-Type": "text/html; charset='utf-8'"});
    const splited = url.split("/");

    const post = getPosts()[splited[2]];

    if(!post)
        renderError404();
    else
    {
        res.write(`
            <html lang="pt-br">
            <head>
                <meta charset='utf-8'>
                <title>Home</title>
            </head>
            <body>
                <h1>${post.title}</h1>
                <h3>${post.created_At}</h3>
                <p>${post.content}</p>
                <br>
                <a href = "/">Back</a>
            `);

        res.end(`</body></html>`);
    }
}

function renderError404(res){
    res.writeHead(404, {"Content-Type": "text/html; charset='utf-8'"});
    //Render a error message if no page is found in the path
    res.end(`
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
    const folder = path.join(__dirname, 'post');
    //Checks if there is a post folder. If not, creates it
    try
    {
        if(!fs.existsSync(folder))
        {
            fs.mkdirSync("/post");
        }
    }
    catch(err)
    {
        console.error(err);
    }
}

function getPosts()
{
    const folder = path.join(__dirname, 'post');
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

function editPost()
{

}

function removePost()
{

}