// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Import the Router
import App from './App.jsx';
import './index.css';
import { Provider } from "react-redux";
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store  } from '../store/store.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  
    <Provider store={store}>
      <PersistGate  loading={null} persistor={persistor}>
      <BrowserRouter>
      <App />
    </BrowserRouter>
    </PersistGate>
    </Provider>
);