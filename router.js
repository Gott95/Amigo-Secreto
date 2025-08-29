// Simple SPA Router for Inventory Management System
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = '';
        this.init();
    }

    init() {
        // Listen for hash changes
        window.addEventListener('hashchange', () => {
            this.handleRouteChange();
        });

        // Handle initial load
        this.handleRouteChange();
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    handleRouteChange() {
        const hash = window.location.hash.slice(1) || '/dashboard';
        const pathParts = hash.split('/').filter(Boolean);
        const route = `/${pathParts[0]}`;
        
        this.currentRoute = route;
        
        // Handle special routes first
        if (hash === '/productos/nuevo') {
            if (this.routes['/productos/nuevo']) {
                this.routes['/productos/nuevo']();
                return;
            }
        }
        
        // Handle parameterized routes
        if (pathParts.length === 2 && (pathParts[0] === 'productos' || pathParts[0] === 'proveedores')) {
            const param = pathParts[1];
            if (param !== 'nuevo' && this.routes[`/${pathParts[0]}/:id`]) {
                this.routes[`/${pathParts[0]}/:id`](param);
                return;
            }
        }
        
        if (this.routes[route]) {
            this.routes[route]();
        } else if (this.routes['/dashboard']) {
            this.routes['/dashboard']();
        }
    }

    navigate(path) {
        window.location.hash = path;
    }
}

// Initialize router
const router = new Router();