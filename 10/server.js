import express from 'express';
import React from 'react';
import ReactDomServer from 'react-dom/server';
import App from './src/App.js';

const app = express();

app.get('/', (req, res) => {
	res.json({ message: 'Hello World' });
});

app.get('/chaicode', (req, res) => {
	const appHTML = ReactDomServer.renderToString(React.createElement(App));

	res.setHeader('Content-Type', 'text/html');

	res.send(`
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <div id='root'>${appHTML}</div>
</body>
</html>
        `);
});

app.listen(3000, () => {
	`Sever is listening ${3000}`;
});
