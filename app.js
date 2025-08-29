// Inventory Management System
class InventoryApp {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.initializeApp();
    }

    initializeApp() {
        // Check for existing session
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isAuthenticated = true;
        }

        // Wait for router to be available
        if (typeof router !== 'undefined') {
            this.setupRoutes();
        } else {
            // Router not ready, wait a bit
            setTimeout(() => {
                this.setupRoutes();
            }, 100);
        }
        
        this.setupEventListeners();
    }

    setupRoutes() {
        // Authentication routes
        router.addRoute('/login', () => this.showLogin());
        router.addRoute('/register', () => this.showRegister());
        router.addRoute('/profile', () => this.showProfile());
        router.addRoute('/usuarios', () => this.showUserManagement());

        // Main dashboard
        router.addRoute('/dashboard', () => this.showDashboard());

        // Product routes
        router.addRoute('/productos', () => this.showProducts());
        router.addRoute('/productos/nuevo', () => this.showNewProduct());
        router.addRoute('/productos/:id', (id) => this.showProductDetail(id));
        router.addRoute('/categorias', () => this.showCategories());
        router.addRoute('/marcas', () => this.showBrands());

        // Inventory routes
        router.addRoute('/inventario', () => this.showInventory());
        router.addRoute('/inventario/movimientos', () => this.showInventoryMovements());
        router.addRoute('/inventario/lotes', () => this.showBatches());
        router.addRoute('/inventario/alertas', () => this.showAlerts());

        // Supplier routes
        router.addRoute('/proveedores', () => this.showSuppliers());
        router.addRoute('/proveedores/:id', (id) => this.showSupplierDetail(id));
        router.addRoute('/ordenes-compra', () => this.showPurchaseOrders());
        router.addRoute('/facturas', () => this.showInvoices());

        // Sales routes
        router.addRoute('/ventas', () => this.showSales());
        router.addRoute('/ventas/nueva', () => this.showNewSale());
        router.addRoute('/pedidos', () => this.showOrders());
        router.addRoute('/descuentos', () => this.showDiscounts());
        router.addRoute('/impuestos', () => this.showTaxes());
    }

    setupEventListeners() {
        // Setup dropdown menus
        document.addEventListener('click', (e) => {
            // Close all dropdowns when clicking outside
            if (!e.target.closest('.nav-dropdown')) {
                document.querySelectorAll('.dropdown-content').forEach(dropdown => {
                    dropdown.style.display = 'none';
                });
            }
        });

        // Setup dropdown toggles
        document.addEventListener('click', (e) => {
            if (e.target.closest('.dropdown-toggle')) {
                e.preventDefault();
                const dropdown = e.target.closest('.nav-dropdown');
                const content = dropdown.querySelector('.dropdown-content');
                const isVisible = content.style.display === 'block';
                
                // Close all other dropdowns
                document.querySelectorAll('.dropdown-content').forEach(d => d.style.display = 'none');
                
                // Toggle current dropdown
                content.style.display = isVisible ? 'none' : 'block';
            }
        });
    }

    checkAuth() {
        if (!this.isAuthenticated) {
            this.showLogin();
            return false;
        }
        return true;
    }

    showNavbar() {
        document.getElementById('navbar').style.display = 'flex';
        // Show admin link if user is admin
        if (this.currentUser && this.currentUser.role === 'admin') {
            document.getElementById('admin-link').style.display = 'block';
        }
    }

    hideNavbar() {
        document.getElementById('navbar').style.display = 'none';
    }

    // Authentication pages
    showLogin() {
        this.hideNavbar();
        const content = `
            <div class="auth-container">
                <div class="auth-form">
                    <div class="auth-header">
                        <i class="bi bi-boxes"></i>
                        <h1>Sistema de Inventario</h1>
                        <p>Iniciar Sesión</p>
                    </div>
                    <form id="loginForm">
                        <div class="form-group">
                            <label for="email">Email:</label>
                            <input type="email" id="email" required>
                        </div>
                        <div class="form-group">
                            <label for="password">Contraseña:</label>
                            <input type="password" id="password" required>
                        </div>
                        <button type="submit" class="btn-primary">Iniciar Sesión</button>
                    </form>
                    <div class="auth-links">
                        <a href="#/register">¿No tienes cuenta? Regístrate</a>
                    </div>
                </div>
            </div>
        `;
        this.render(content);
        this.setupLoginForm();
    }

    showRegister() {
        this.hideNavbar();
        const content = `
            <div class="auth-container">
                <div class="auth-form">
                    <div class="auth-header">
                        <i class="bi bi-boxes"></i>
                        <h1>Sistema de Inventario</h1>
                        <p>Registro de Usuario</p>
                    </div>
                    <form id="registerForm">
                        <div class="form-group">
                            <label for="name">Nombre:</label>
                            <input type="text" id="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email:</label>
                            <input type="email" id="email" required>
                        </div>
                        <div class="form-group">
                            <label for="password">Contraseña:</label>
                            <input type="password" id="password" required>
                        </div>
                        <div class="form-group">
                            <label for="confirmPassword">Confirmar Contraseña:</label>
                            <input type="password" id="confirmPassword" required>
                        </div>
                        <button type="submit" class="btn-primary">Registrarse</button>
                    </form>
                    <div class="auth-links">
                        <a href="#/login">¿Ya tienes cuenta? Inicia sesión</a>
                    </div>
                </div>
            </div>
        `;
        this.render(content);
        this.setupRegisterForm();
    }

    showDashboard() {
        if (!this.checkAuth()) return;
        this.showNavbar();
        
        const content = `
            <div class="dashboard">
                <div class="dashboard-header">
                    <h1>Dashboard</h1>
                    <p>Bienvenido, ${this.currentUser.name}</p>
                </div>
                <div class="dashboard-stats">
                    <div class="stat-card">
                        <i class="bi bi-box-seam"></i>
                        <div class="stat-info">
                            <h3>1,234</h3>
                            <p>Productos</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="bi bi-archive"></i>
                        <div class="stat-info">
                            <h3>856</h3>
                            <p>En Stock</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="bi bi-exclamation-triangle"></i>
                        <div class="stat-info">
                            <h3>23</h3>
                            <p>Stock Bajo</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="bi bi-currency-dollar"></i>
                        <div class="stat-info">
                            <h3>$45,678</h3>
                            <p>Ventas del Mes</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-content">
                    <div class="dashboard-section">
                        <h2>Alertas de Inventario</h2>
                        <div class="alert-list">
                            <div class="alert-item">
                                <i class="bi bi-exclamation-circle text-warning"></i>
                                <span>Producto ABC tiene stock bajo (5 unidades)</span>
                            </div>
                            <div class="alert-item">
                                <i class="bi bi-exclamation-triangle text-danger"></i>
                                <span>Producto XYZ sin stock</span>
                            </div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <h2>Actividad Reciente</h2>
                        <div class="activity-list">
                            <div class="activity-item">
                                <span class="activity-time">Hace 2 horas</span>
                                <span>Venta registrada: $1,250</span>
                            </div>
                            <div class="activity-item">
                                <span class="activity-time">Hace 4 horas</span>
                                <span>Nuevo producto agregado: Laptop HP</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.render(content);
    }

    // Product Management
    showProducts() {
        if (!this.checkAuth()) return;
        this.showNavbar();
        
        const content = `
            <div class="page-container">
                <div class="page-header">
                    <h1>Productos</h1>
                    <a href="#/productos/nuevo" class="btn-primary">
                        <i class="bi bi-plus"></i> Nuevo Producto
                    </a>
                </div>
                <div class="page-content">
                    <div class="filters">
                        <input type="text" placeholder="Buscar productos..." class="search-input">
                        <select class="filter-select">
                            <option value="">Todas las categorías</option>
                            <option value="electronica">Electrónica</option>
                            <option value="ropa">Ropa</option>
                            <option value="hogar">Hogar</option>
                        </select>
                    </div>
                    <div class="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Categoría</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>001</td>
                                    <td>Laptop Dell</td>
                                    <td>Electrónica</td>
                                    <td>$1,299</td>
                                    <td>15</td>
                                    <td>
                                        <a href="#/productos/001" class="btn-sm">
                                            <i class="bi bi-eye"></i>
                                        </a>
                                        <button class="btn-sm btn-danger">
                                            <i class="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>002</td>
                                    <td>Mouse Wireless</td>
                                    <td>Electrónica</td>
                                    <td>$25</td>
                                    <td>50</td>
                                    <td>
                                        <a href="#/productos/002" class="btn-sm">
                                            <i class="bi bi-eye"></i>
                                        </a>
                                        <button class="btn-sm btn-danger">
                                            <i class="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.render(content);
    }

    showNewProduct() {
        if (!this.checkAuth()) return;
        this.showNavbar();
        
        const content = `
            <div class="page-container">
                <div class="page-header">
                    <h1>Nuevo Producto</h1>
                    <a href="#/productos" class="btn-secondary">
                        <i class="bi bi-arrow-left"></i> Volver
                    </a>
                </div>
                <div class="page-content">
                    <form id="productForm" class="form-container">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="productName">Nombre del Producto:</label>
                                <input type="text" id="productName" required>
                            </div>
                            <div class="form-group">
                                <label for="productCategory">Categoría:</label>
                                <select id="productCategory" required>
                                    <option value="">Seleccionar categoría</option>
                                    <option value="electronica">Electrónica</option>
                                    <option value="ropa">Ropa</option>
                                    <option value="hogar">Hogar</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="productBrand">Marca:</label>
                                <input type="text" id="productBrand">
                            </div>
                            <div class="form-group">
                                <label for="productPrice">Precio:</label>
                                <input type="number" id="productPrice" step="0.01" required>
                            </div>
                            <div class="form-group">
                                <label for="productStock">Stock Inicial:</label>
                                <input type="number" id="productStock" required>
                            </div>
                            <div class="form-group">
                                <label for="productMinStock">Stock Mínimo:</label>
                                <input type="number" id="productMinStock">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="productDescription">Descripción:</label>
                            <textarea id="productDescription" rows="4"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn-primary">Guardar Producto</button>
                            <button type="button" class="btn-secondary" onclick="router.navigate('/productos')">Cancelar</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        this.render(content);
        this.setupProductForm();
    }

    // Inventory Management
    showInventory() {
        if (!this.checkAuth()) return;
        this.showNavbar();
        
        const content = `
            <div class="page-container">
                <div class="page-header">
                    <h1>Inventario Actual</h1>
                    <button class="btn-primary" onclick="this.exportInventory()">
                        <i class="bi bi-download"></i> Exportar
                    </button>
                </div>
                <div class="page-content">
                    <div class="filters">
                        <input type="text" placeholder="Buscar en inventario..." class="search-input">
                        <select class="filter-select">
                            <option value="">Todos los estados</option>
                            <option value="in-stock">En Stock</option>
                            <option value="low-stock">Stock Bajo</option>
                            <option value="out-of-stock">Sin Stock</option>
                        </select>
                    </div>
                    <div class="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>SKU</th>
                                    <th>Stock Actual</th>
                                    <th>Stock Mínimo</th>
                                    <th>Estado</th>
                                    <th>Última Actualización</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Laptop Dell</td>
                                    <td>DELL-001</td>
                                    <td>15</td>
                                    <td>10</td>
                                    <td><span class="badge badge-success">En Stock</span></td>
                                    <td>2024-01-15</td>
                                </tr>
                                <tr>
                                    <td>Mouse Wireless</td>
                                    <td>MSE-002</td>
                                    <td>3</td>
                                    <td>5</td>
                                    <td><span class="badge badge-warning">Stock Bajo</span></td>
                                    <td>2024-01-14</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.render(content);
    }

    // Helper methods
    setupLoginForm() {
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simulate login (in real app, this would be an API call)
            if (email && password) {
                this.currentUser = {
                    id: 1,
                    name: 'Usuario Demo',
                    email: email,
                    role: email.includes('admin') ? 'admin' : 'user'
                };
                this.isAuthenticated = true;
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                router.navigate('/dashboard');
            }
        });
    }

    setupRegisterForm() {
        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }
            
            // Simulate registration
            this.currentUser = {
                id: Date.now(),
                name: name,
                email: email,
                role: 'user'
            };
            this.isAuthenticated = true;
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            router.navigate('/dashboard');
        });
    }

    setupProductForm() {
        document.getElementById('productForm').addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate product creation
            alert('Producto creado exitosamente');
            router.navigate('/productos');
        });
    }

    render(content) {
        document.getElementById('app').innerHTML = content;
    }

    // Placeholder methods for remaining routes
    showProfile() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Mi Perfil</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showUserManagement() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Gestión de Usuarios</h1><p>Solo para administradores...</p></div>'); }
    showProductDetail(id) { if (!this.checkAuth()) return; this.showNavbar(); this.render(`<div class="page-container"><h1>Detalle del Producto ${id}</h1><p>Funcionalidad en desarrollo...</p></div>`); }
    showCategories() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Categorías</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showBrands() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Marcas</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showInventoryMovements() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Movimientos de Inventario</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showBatches() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Control de Lotes</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showAlerts() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Alertas de Stock</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showSuppliers() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Proveedores</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showSupplierDetail(id) { if (!this.checkAuth()) return; this.showNavbar(); this.render(`<div class="page-container"><h1>Detalle del Proveedor ${id}</h1><p>Funcionalidad en desarrollo...</p></div>`); }
    showPurchaseOrders() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Órdenes de Compra</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showInvoices() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Facturas</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showSales() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Ventas</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showNewSale() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Nueva Venta</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showOrders() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Pedidos</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showDiscounts() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Descuentos</h1><p>Funcionalidad en desarrollo...</p></div>'); }
    showTaxes() { if (!this.checkAuth()) return; this.showNavbar(); this.render('<div class="page-container"><h1>Impuestos</h1><p>Funcionalidad en desarrollo...</p></div>'); }
}

// Global logout function
function logout() {
    localStorage.removeItem('currentUser');
    location.reload();
}

// Initialize the app
const app = new InventoryApp();