
/*
 * Redirect v1.0
 * Skylark
 *
 * Internal Navigation Utility
 * Faceless | Lightweight | Case-Insensitive
 */

(function () {
    "use strict";

    const VERSION = "1.0";
    const BASE = "https://skylark-inc.github.io";

    // Registered commands
    const routes = Object.freeze({

        // Home
        "/home": "/",
        "/base": "/",

        // Internal utility
        "/redirect": "/",

        // Support
        "/support": "/Support/",
        "/sos": "/Support/",

        // Edition utilities
        "/find": "/FindEdition/",
        "/up": "/UpgradeEdition/",
        "/down": "/DowngradeEdition/",

        // Auto Launch
        "/go": "/AutoLaunch/",

        // Supported Skylark Editions
        "/skylark-edition6": "/Skylark-Edition26/",
        "/skylark-edition7": "/Skylark-Edition27/"

    });

    // Redirect protection
    const MAX_REDIRECTS = 10;
    const TIME_WINDOW = 10000;
    const STORAGE_KEY = "skylark_redirect_history";

    // Normalize the requested command
    const command = window.location.pathname
        .replace(/\/+$/, "")
        .toLowerCase() || "/";

    // Internal error handler
    function internalError() {
        document.documentElement.innerHTML = `
            <head>
                <title>Redirect Error</title>
            </head>
            <body>
                <h1>Redirect Error</h1>
                <p>Unable to complete the request.</p>
                <p>Please try again later.</p>
                <a href="/">Return Home</a>
            </body>
        `;

        window.history.replaceState(
            null,
            "",
            "/error"
        );
    }

    // Prevent public access to the internal error route
    if (command === "/error") {
        return;
    }

    // Home requires no redirection
    if (command === "/") {
        return;
    }

    // Unknown command: allow the standard 404 page
    if (!Object.prototype.hasOwnProperty.call(routes, command)) {
        return;
    }

    try {
        const destination = new URL(routes[command], BASE);

        // Prevent redirect loops
        if (destination.href === window.location.href) {
            return;
        }

        // Check redirect frequency
        const now = Date.now();

        let history = JSON.parse(
            sessionStorage.getItem(STORAGE_KEY) || "[]"
        );

        history = history.filter(
            timestamp => now - timestamp < TIME_WINDOW
        );

        if (history.length >= MAX_REDIRECTS) {
            internalError();
            return;
        }

        history.push(now);

        sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(history)
        );

        // Execute redirect
        window.location.replace(destination.href);

    } catch (error) {
        internalError();
    }

})();
