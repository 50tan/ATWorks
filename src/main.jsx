import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';
import './index.css';
import boot from './lib/boot.js';

// render synchronously so section anchors exist before the page finishes loading
flushSync(() => createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>));
boot();
