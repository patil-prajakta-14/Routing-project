import React from "react";
import ReactDOM from "react-dom/client";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./App.css";

const entryPoint = document.querySelector(".root");

const root = ReactDOM.createRoot(entryPoint);

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter> 
    </React.StrictMode>
);