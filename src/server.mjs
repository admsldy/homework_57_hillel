import http from 'node:http'

import queryString from 'query-string'

const PORT = 3000

const server = http.createServer((req, res) => {
    try {
        if (req.method !== 'GET' && req.method !== 'POST') {
            const notAllowed = '<h1>Method Not Allowed</h1>';
            res.statusCode = 405;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('Content-Length', Buffer.byteLength(notAllowed));
            res.end(notAllowed);
            return;
        }
        if (req.method === 'GET' && req.url === '/') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.setHeader('X-Content-Type-Options', 'nosniff')
            res.setHeader('Content-Length', Buffer.byteLength(rootHtmlTemplate))
            res.end(rootHtmlTemplate)
            return
        }

        if (req.method === 'GET' && req.url === '/about') {
            res.statusCode = 200;

            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.setHeader('X-Content-Type-Options', 'nosniff')
            res.setHeader('Content-Length', Buffer.byteLength(aboutHtmlTemplate))
            res.end(aboutHtmlTemplate)
            return
        }

        if (req.method === 'GET' && req.url === '/contact') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.setHeader('X-Content-Type-Options', 'nosniff')
            res.setHeader('Content-Length', Buffer.byteLength(contactHtmlTemplate))
            res.end(contactHtmlTemplate)
            return
        }

        if (req.method === 'POST' && req.url === '/submit') {
            let dataJSON = ''
            req.on('data', (chunk) => (dataJSON += chunk))

            req.on('end', () => {
                console.log('Received data:', dataJSON)
                const parsed = queryString.parse(dataJSON)

                if (!parsed.name?.trim() || !parsed.email?.trim()) {
                    const invalidForm = '<h1>Invalid form data</h1>'
                    res.statusCode = 400
                    res.setHeader('Content-Type', 'text/html; charset=utf-8')
                    res.setHeader('X-Content-Type-Options', 'nosniff')
                    res.setHeader('Content-Length', Buffer.byteLength(invalidForm))
                    res.end(invalidForm)
                    return
                }

                const html = createSubmitTemplate(parsed.name, parsed.email)

                res.statusCode = 200
                res.setHeader('Content-Type', 'text/html; charset=utf-8')
                res.setHeader('X-Content-Type-Options', 'nosniff')
                res.setHeader('Content-Length', Buffer.byteLength(html))
                res.end(html)
            })
            return
        }

        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('X-Content-Type-Options', 'nosniff')
        res.setHeader('Content-Length', Buffer.byteLength(notFoundTemplate))
        res.end(notFoundTemplate)
    } catch (err) {
        console.error(err);

        const serverError = createHtmlTemplate(
            'Server Error',
            '<h1>Server Error</h1><p>Error 500</p>'
        );

        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Length', Buffer.byteLength(serverError));
        res.end(serverError);
    }
})



const createHtmlTemplate = (title, htmlInjection) => {
    return `<!DOCTYPE html>
    <html lang="en">

        <head>
            <meta charset="UTF-8" />
            <title>${title}</title>
        </head>
        <body>
            ${htmlInjection}
        </body>
    </html>`
}

const rootHtmlTemplate = createHtmlTemplate(
    'Home',
    '<h1>Home</h1> <p>Welcome to the Home Page</p>'
)

const aboutHtmlTemplate = createHtmlTemplate(
    'About',
    '<h1>About</h1> <p>Learn more about us</p>'
)
const contactHtmlTemplate = createHtmlTemplate(
    'Contact',
    '<h1>Contact</h1> <p>Get in touch</p>'
)
const createSubmitTemplate = (name, email) => {
    return createHtmlTemplate(
        'Form Submitted',
        `
        <h1>Form Submitted</h1>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        `
    )
}
const notFoundTemplate = createHtmlTemplate(
    'Page Not Found',
    '<h1>Page Not Found</h1>'
)

const serverError = createHtmlTemplate(
    'Server Error',
    '<h1>Server Error</h1>'
)
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
export { server };
