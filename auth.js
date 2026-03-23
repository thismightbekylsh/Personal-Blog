const USER_AUTH = 'admin';
const USER_PASS = 'admin';

function decodeCredentials(req){   
    const authHeader = req.headers['authorization'];
    if (!authHeader) return null;

    const [type, credentials] = authHeader.split(' ');

    return Buffer.from(credentials, 'base64').toString('utf8');
}

function authAdmin(credentials)
{
    if (!credentials) return false;

    [user, pass] = credentials.split(':');
    return (user === USER_AUTH && pass === USER_PASS);
}

function send401(res)
{
    res.writeHead(401, {
        'WWW-Authenticate': 'Basic realm="Admin"',
        'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end("Restrict Acess: Type user and password.");
}

module.exports = {decodeCredentials, authAdmin, send401};