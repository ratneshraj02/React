import fs from 'fs-extra';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { teas } from '../src/data.js';
import {App} from '../src/App.js';
import ReactDomServer from 'react-dom/server';
import React from 'react';

//GET __dirname

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Define out path
const outputPath = path.join(__dirname, '../dist');
const htmlTemplatePath = path.join(__dirname, '../src/template.html');

const outputHtmlPath = path.join(outputPath, 'index.html');

const template = fs.readFileSync(htmlTemplatePath, 'utf-8');

const appHTML = ReactDomServer.renderToStaticMarkup(
	React.createElement(App, { teas }),
);

const finalHTML = template.replace('<!--app-->', appHTML);

//write output file
fs.ensureDir(outputPath);
fs.writeFileSync(outputHtmlPath, finalHTML, 'utf-8');

console.log('Build completed. Output written to .dist/index.html');
