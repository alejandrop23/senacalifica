<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SENA Califica</title>
    <style>
        /* Estilos generales */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f5f5f5;
            color: #333;
        }
        
        .container {
            display: flex;
            min-height: 100vh;
        }
        
        /* Sidebar */
        .sidebar {
            width: 250px;
            background-color: #2c3e50;
            color: white;
            padding: 20px 0;
            position: fixed;
            height: 100vh;
            overflow-y: auto;
        }
        
        .logo {
            text-align: center;
            padding: 20px 0;
            border-bottom: 1px solid #34495e;
            margin-bottom: 20px;
        }
        
        .logo h1 {
            font-size: 24px;
            font-weight: bold;
        }
        
        .menu {
            list-style: none;
            padding: 0 15px;
        }
        
        .menu li {
            margin-bottom: 10px;
        }
        
        .menu a {
            color: #ecf0f1;
            text-decoration: none;
            display: block;
            padding: 12px 15px;
            border-radius: 5px;
            transition: background-color 0.3s;
        }
        
        .menu a:hover, .menu a.active {
            background-color: #34495e;
        }
        
        /* Contenido principal */
        .main-content {
            flex: 1;
            margin-left: 250px;
            padding: 20px;
        }
        
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 1px solid #ddd;
        }
        
        .search-bar {
            flex: 1;
            max-width: 400px;
        }
        
        .search-bar input {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        
        .user-profile {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .user-profile img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #3498db;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
        }
        
        /* Tarjetas y paneles */
        .card {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            margin-bottom: 20px;
        }
        
        .card h2 {
            margin-bottom: 15px;
            color: #2c3e50;
            border-bottom: 1px solid #eee;
            padding-bottom: 10px;
        }
        
        .stats-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 20px;
        }
        
        .stat-card {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            text-align: center;
        }
        
        .stat-card h3 {
            font-size: 14px;
            color: #7f8c8d;
            margin-bottom: 10px;
        }
        
        .stat-card .number {
            font-size: 32px;
            font-weight: bold;
            color: #2c3e50;
        }
        
        /* Tablas */
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }
        
        th, td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        
        th {
            background-color: #f8f9fa;
            font-weight: 600;
            color: #2c3e50;
        }
        
        tr:hover {
            background-color: #f8f9fa;
        }
        
        .btn {
            padding: 8px 15px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            transition: background-color 0.3s;
        }
        
        .btn-primary {
            background-color: #3498db;
            color: white;
        }
        
        .btn-primary:hover {
            background-color: #2980b9;
        }
        
        .btn-secondary {
            background-color: #95a5a6;
            color: white;
        }
        
        .btn-secondary:hover {
            background-color: #7f8c8d;
        }
        
        .btn-success {
            background-color: #27ae60;
            color: white;
        }
        
        .btn-success:hover {
            background-color: #219a52;
        }
        
        /* Formularios */
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
        }
        
        .form-control {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
        }
        
        .form-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        
        /* Zona de arrastrar archivos */
        .drop-zone {
            border: 2px dashed #3498db;
            border-radius: 8px;
            padding: 40px 20px;
            text-align: center;
            margin-bottom: 20px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .drop-zone:hover {
            background-color: #f8f9fa;
        }
        
        .drop-zone p {
            margin-bottom: 15px;
            color: #7f8c8d;
        }
        
        /* Alertas */
        .alert {
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }
        
        .alert-warning {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            color: #856404;
        }
        
        .alert-info {
            background-color: #d1ecf1;
            border: 1px solid #bee5eb;
            color: #0c5460;
        }
        
        /* Página de login */
        .login-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #f5f5f5;
        }
        
        .login-card {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            padding: 40px;
            width: 100%;
            max-width: 400px;
        }
        
        .login-card h1 {
            text-align: center;
            margin-bottom: 30px;
            color: #2c3e50;
        }
        
        .checkbox-group {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .checkbox-group input {
            margin-right: 10px;
        }
        
        .login-footer {
            text-align: center;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
        
        .login-footer a {
            color: #3498db;
            text-decoration: none;
        }
        
        /* Radio buttons para tipo de cuenta */
        .radio-group {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
        }
        
        .radio-option {
            display: flex;
            align-items: center;
        }
        
        .radio-option input {
            margin-right: 8px;
        }
        
        /* Ocultar secciones por defecto */
        .page-section {
            display: none;
        }
        
        .page-section.active {
            display: block;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .container {
                flex-direction: column;
            }
            
            .sidebar {
                width: 100%;
                height: auto;
                position: relative;
            }
            
            .main-content {
                margin-left: 0;
            }
            
            .stats-container {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <!-- Página de Login (página inicial) -->
    <div id="login-page" class="login-container">
        <div class="login-card">
            <h1>SENA Califica</h1>
            <form id="login-form">
                <div class="form-group">
                    <input type="email" class="form-control" placeholder="Correo electrónico" required>
                </div>
                <div class="form-group">
                    <input type="password" class="form-control" placeholder="Contraseña" required>
                </div>
                <div class="checkbox-group">
                    <input type="checkbox" id="remember">
                    <label for="remember">Recordarme</label>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Iniciar sesión</button>
            </form>
            <div class="login-footer">
                <a href="#" id="forgot-password">¿Olvidaste tu contraseña?</a>
                <p>¿Nuevo en SENA Califica? Crea tu cuenta como instructor o coordinador para comenzar a optimizar tu gestión académica.</p>
                <a href="#" id="go-to-register">Registrarse</a>
            </div>
        </div>
    </div>

    <!-- Página de Registro -->
    <div id="register-page" class="login-container" style="display: none;">
        <div class="login-card">
            <h1>SENA Califica</h1>
            <form id="register-form">
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Nombre completo" required>
                </div>
                <div class="form-group">
                    <input type="email" class="form-control" placeholder="Correo electrónico" required>
                </div>
                <div class="form-group">
                    <input type="password" class="form-control" placeholder="Contraseña" required>
                </div>
                <div class="form-group">
                    <input type="password" class="form-control" placeholder="Confirmar contraseña" required>
                </div>
                <div class="form-group">
                    <label>Tipo de cuenta</label>
                    <div class="radio-group">
                        <div class="radio-option">
                            <input type="radio" id="instructor" name="account-type" value="instructor" checked>
                            <label for="instructor">Instructor</label>
                        </div>
                        <div class="radio-option">
                            <input type="radio" id="coordinator" name="account-type" value="coordinator">
                            <label for="coordinator">Coordinador</label>
                        </div>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Registrarse</button>
            </form>
            <div class="login-footer">
                <a href="#" id="go-to-login">¿Ya tienes una cuenta? Iniciar sesión</a>
            </div>
        </div>
    </div>

    <!-- Dashboard Principal (oculto inicialmente) -->
    <div id="dashboard" style="display: none;">
        <div class="container">
            <!-- Sidebar -->
            <div class="sidebar">
                <div class="logo">
                    <h1>SENA Califica</h1>
                </div>
                <ul class="menu">
                    <li><a href="#" class="menu-link active" data-page="dashboard-page">Dashboard</a></li>
                    <li><a href="#" class="menu-link" data-page="file-upload-page">File Upload</a></li>
                    <li><a href="#" class="menu-link" data-page="ficha-overview-page">Ficha Overview</a></li>
                    <li><a href="#" class="menu-link" data-page="reports-page">Reports</a></li>
                    <li><a href="#" class="menu-link" data-page="settings-page">Settings</a></li>
                    <li><a href="#" id="logout-link">Cerrar Sesión</a></li>
                </ul>
            </div>

            <!-- Contenido Principal -->
            <div class="main-content">
                <!-- Header -->
                <div class="header">
                    <div class="search-bar">
                        <input type="text" id="search-input" placeholder="Search...">
                    </div>
                    <div class="user-profile">
                        <div id="user-avatar">MR</div>
                        <span id="user-name">Maria Rodriguez</span>
                    </div>
                </div>

                <!-- Sección Dashboard -->
                <div id="dashboard-page" class="page-section active">
                    <h1>Dashboard</h1>
                    
                    <div class="stats-container">
                        <div class="stat-card">
                            <h3>Total Fichas</h3>
                            <div class="number">42</div>
                        </div>
                        <div class="stat-card">
                            <h3>Active Fichas</h3>
                            <div class="number">38</div>
                        </div>
                        <div class="stat-card">
                            <h3>Students Enrolled</h3>
                            <div class="number">1,245</div>
                        </div>
                        <div class="stat-card">
                            <h3>Pending Reviews</h3>
                            <div class="number">7</div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Academic Risk Alerts</h2>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 001:</strong> 5 students at risk of failing due to low grades.</p>
                        </div>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 003:</strong> 3 students with incomplete attendance records.</p>
                        </div>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 007:</strong> 1 student with no grades submitted for Q3.</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>AI-Generated Recommendations</h2>
                        <div class="alert alert-info">
                            <p><strong>Review Ficha 001:</strong> Consider providing additional support for at-risk students.</p>
                        </div>
                        <div class="alert alert-info">
                            <p><strong>Data Consistency:</strong> Verify attendance data for Ficha 003.</p>
                        </div>
                        <div class="alert alert-info">
                            <p><strong>Performance Trend:</strong> Ficha 005 shows improving average grades.</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Recent Fichas</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>FICHA ID</th>
                                    <th>PROGRAM</th>
                                    <th>INSTRUCTOR</th>
                                    <th>STATUS</th>
                                    <th>LAST UPDATED</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Ficha_001</td>
                                    <td>Software Development</td>
                                    <td>Maria Rodriguez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-26</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_002</td>
                                    <td>Graphic Design</td>
                                    <td>Juan Perez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-25</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_003</td>
                                    <td>Digital Marketing</td>
                                    <td>Ana Gomez</td>
                                    <td>PENDING REVIEW</td>
                                    <td>2023-10-24</td>
                                    <td><button class="btn btn-secondary">Review Data</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_004</td>
                                    <td>Network Administration</td>
                                    <td>Carlos Sanchez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-23</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_005</td>
                                    <td>Web Development</td>
                                    <td>Laura Diaz</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-22</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Sección File Upload -->
                <div id="file-upload-page" class="page-section">
                    <h1>Upload New Ficha File</h1>
                    
                    <div class="card">
                        <div class="drop-zone" id="drop-zone">
                            <p>Drag & drop your Excel file here, or</p>
                            <button class="btn btn-primary" id="browse-files">Browse Files</button>
                            <input type="file" id="file-input" accept=".xlsx, .xls" style="display: none;">
                        </div>
                        <p>Supported formats: .xlsx, .xls (Max 10MB)</p>
                    </div>
                    
                    <div class="card">
                        <h2>Upload Status</h2>
                        <p id="upload-status">No file selected yet. Please upload a file to begin processing.</p>
                    </div>
                    
                    <div class="card">
                        <h2>AI Insights & Recommendations</h2>
                        <p id="ai-insights">AI recommendations will appear here after your file is processed.</p>
                        <p>These may include data quality suggestions, potential errors, or academic risk alerts.</p>
                    </div>
                </div>

                <!-- Sección Ficha Overview -->
                <div id="ficha-overview-page" class="page-section">
                    <h1>Ficha Overview Dashboard</h1>
                    
                    <div class="stats-container">
                        <div class="stat-card">
                            <h3>Total Fichas</h3>
                            <div class="number">42</div>
                        </div>
                        <div class="stat-card">
                            <h3>Active Fichas</h3>
                            <div class="number">38</div>
                        </div>
                        <div class="stat-card">
                            <h3>Students Enrolled</h3>
                            <div class="number">1,245</div>
                        </div>
                        <div class="stat-card">
                            <h3>Pending Reviews</h3>
                            <div class="number">7</div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Academic Risk Alerts</h2>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 001:</strong> 5 students at risk of failing due to low grades.</p>
                        </div>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 003:</strong> 3 students with incomplete attendance records.</p>
                        </div>
                        <div class="alert alert-warning">
                            <p><strong>Ficha 007:</strong> 1 student with no grades submitted for Q3.</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>AI-Generated Recommendations</h2>
                        <div class="alert alert-info">
                            <p><strong>Review Ficha 001:</strong> Consider providing additional support for at-risk students.</p>
                        </div>
                        <div class="alert alert-info">
                            <p><strong>Data Consistency:</strong> Verify attendance data for Ficha 003.</p>
                        </div>
                        <div class="alert alert-info">
                            <p><strong>Performance Trend:</strong> Ficha 005 shows improving average grades.</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Recent Fichas</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>FICHA ID</th>
                                    <th>PROGRAM</th>
                                    <th>INSTRUCTOR</th>
                                    <th>STATUS</th>
                                    <th>LAST UPDATED</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Ficha_001</td>
                                    <td>Software Development</td>
                                    <td>Maria Rodriguez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-26</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_002</td>
                                    <td>Graphic Design</td>
                                    <td>Juan Perez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-25</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_003</td>
                                    <td>Digital Marketing</td>
                                    <td>Ana Gomez</td>
                                    <td>PENDING REVIEW</td>
                                    <td>2023-10-24</td>
                                    <td><button class="btn btn-secondary">Review Data</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_004</td>
                                    <td>Network Administration</td>
                                    <td>Carlos Sanchez</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-23</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>Ficha_005</td>
                                    <td>Web Development</td>
                                    <td>Laura Diaz</td>
                                    <td>ACTIVE</td>
                                    <td>2023-10-22</td>
                                    <td><button class="btn btn-primary">View Details</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Sección Reports -->
                <div id="reports-page" class="page-section">
                    <h1>Reports Dashboard</h1>
                    
                    <div class="card">
                        <h2>Generate New Report</h2>
                        <div class="form-group">
                            <label for="report-type">Report Type</label>
                            <select id="report-type" class="form-control">
                                <option value="">Select a report type</option>
                                <option value="academic-risk">Academic Risk</option>
                                <option value="attendance-summary">Attendance Summary</option>
                                <option value="ficha-progress">Ficha Progress Overview</option>
                                <option value="data-quality">Data Quality Audit</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="end-date">End Date</label>
                            <input type="date" id="end-date" class="form-control">
                        </div>
                        <div class="form-actions">
                            <button class="btn btn-primary" id="generate-report">Generate Report</button>
                            <button class="btn btn-secondary" id="reset-filters">Reset Filters</button>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Recent Reports</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>REPORT ID</th>
                                    <th>TYPE</th>
                                    <th>GENERATED BY</th>
                                    <th>DATE</th>
                                    <th>STATUS</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>RPT-001</td>
                                    <td>Academic Risk</td>
                                    <td>Maria Rodriguez</td>
                                    <td>2023-10-26</td>
                                    <td>COMPLETED</td>
                                    <td><button class="btn btn-primary">View / Download</button></td>
                                </tr>
                                <tr>
                                    <td>RPT-002</td>
                                    <td>Attendance Summary</td>
                                    <td>Juan Perez</td>
                                    <td>2023-10-25</td>
                                    <td>COMPLETED</td>
                                    <td><button class="btn btn-primary">View / Download</button></td>
                                </tr>
                                <tr>
                                    <td>RPT-003</td>
                                    <td>Ficha Progress Overview</td>
                                    <td>Maria Rodriguez</td>
                                    <td>2023-10-24</td>
                                    <td>PROCESSING</td>
                                    <td><button class="btn btn-secondary">View Details</button></td>
                                </tr>
                                <tr>
                                    <td>RPT-004</td>
                                    <td>Data Quality Audit</td>
                                    <td>Ana Gomez</td>
                                    <td>2023-10-23</td>
                                    <td>COMPLETED</td>
                                    <td><button class="btn btn-primary">View / Download</button></td>
                                </tr>
                                <tr>
                                    <td>RPT-005</td>
                                    <td>Academic Risk</td>
                                    <td>Juan Perez</td>
                                    <td>2023-10-22</td>
                                    <td>COMPLETED</td>
                                    <td><button class="btn btn-primary">View / Download</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Sección Settings -->
                <div id="settings-page" class="page-section">
                    <h1>Instructor Profile</h1>
                    
                    <div class="card">
                        <div style="display: flex; align-items: center; margin-bottom: 20px;">
                            <div id="profile-avatar" style="width: 60px; height: 60px; border-radius: 50%; background-color: #3498db; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 24px; margin-right: 15px;">MR</div>
                            <div>
                                <h2>Maria Rodriguez</h2>
                                <p>Lead Instructor</p>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>EMAIL ADDRESS</label>
                            <p>maria.rodriguez@sena.edu.co</p>
                        </div>
                        
                        <div class="form-group">
                            <label>DEPARTMENT</label>
                            <p>Technology & Innovation</p>
                        </div>
                        
                        <div class="form-group">
                            <label>EMPLOYEE ID</label>
                            <p>SENA-1001</p>
                        </div>
                        
                        <div class="form-group">
                            <label>LAST LOGIN</label>
                            <p>2023-10-26 10:30 AM</p>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2>Edit Profile</h2>
                        <div class="form-group">
                            <label for="full-name">Full Name</label>
                            <input type="text" id="full-name" class="form-control" value="Maria Rodriguez">
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" class="form-control" value="maria.rodriguez@sena.edu.co">
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" class="form-control" value="+57 310 123 4567">
                        </div>
                        <div class="form-actions">
                            <button class="btn btn-success" id="save-profile">Save Changes</button>
                            <button class="btn btn-primary" id="change-password-btn">Change Password</button>
                        </div>
                    </div>
                </div>

                <!-- Sección Change Password (modal) -->
                <div id="change-password-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
                    <div class="card" style="width: 90%; max-width: 500px;">
                        <h2>Change Password</h2>
                        <div class="form-group">
                            <label for="current-password">Current Password</label>
                            <input type="password" id="current-password" class="form-control" placeholder="Enter current password">
                        </div>
                        <div class="form-group">
                            <label for="new-password">New Password</label>
                            <input type="password" id="new-password" class="form-control" placeholder="Enter new password">
                        </div>
                        <div class="form-group">
                            <label for="confirm-password">Confirm New Password</label>
                            <input type="password" id="confirm-password" class="form-control" placeholder="Confirm new password">
                        </div>
                        <div class="form-actions">
                            <button class="btn btn-success" id="save-password">Save Changes</button>
                            <button class="btn btn-secondary" id="cancel-password">Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Variables globales
        let currentUser = null;
        
        // Elementos del DOM
        const loginPage = document.getElementById('login-page');
        const registerPage = document.getElementById('register-page');
        const dashboard = document.getElementById('dashboard');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const goToRegisterLink = document.getElementById('go-to-register');
        const goToLoginLink = document.getElementById('go-to-login');
        const logoutLink = document.getElementById('logout-link');
        const menuLinks = document.querySelectorAll('.menu-link');
        const pageSections = document.querySelectorAll('.page-section');
        const changePasswordBtn = document.getElementById('change-password-btn');
        const changePasswordModal = document.getElementById('change-password-modal');
        const cancelPasswordBtn = document.getElementById('cancel-password');
        const savePasswordBtn = document.getElementById('save-password');
        const browseFilesBtn = document.getElementById('browse-files');
        const fileInput = document.getElementById('file-input');
        const dropZone = document.getElementById('drop-zone');
        const uploadStatus = document.getElementById('upload-status');
        const aiInsights = document.getElementById('ai-insights');
        const generateReportBtn = document.getElementById('generate-report');
        const resetFiltersBtn = document.getElementById('reset-filters');
        const saveProfileBtn = document.getElementById('save-profile');

        // Navegación entre páginas de autenticación
        goToRegisterLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginPage.style.display = 'none';
            registerPage.style.display = 'flex';
        });

        goToLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            registerPage.style.display = 'none';
            loginPage.style.display = 'flex';
        });

        // Login
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simular autenticación exitosa
            currentUser = {
                name: "Maria Rodriguez",
                email: document.querySelector('#login-form input[type="email"]').value,
                avatar: "MR"
            };
            
            // Actualizar información del usuario en el dashboard
            document.getElementById('user-name').textContent = currentUser.name;
            document.getElementById('user-avatar').textContent = currentUser.avatar;
            document.getElementById('profile-avatar').textContent = currentUser.avatar;
            
            // Mostrar dashboard y ocultar login
            loginPage.style.display = 'none';
            dashboard.style.display = 'block';
        });

        // Registro
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simular registro exitoso
            const fullName = document.querySelector('#register-form input[type="text"]').value;
            const email = document.querySelectorAll('#register-form input[type="email"]')[0].value;
            
            currentUser = {
                name: fullName,
                email: email,
                avatar: fullName.split(' ').map(n => n[0]).join('').toUpperCase()
            };
            
            // Actualizar información del usuario en el dashboard
            document.getElementById('user-name').textContent = currentUser.name;
            document.getElementById('user-avatar').textContent = currentUser.avatar;
            document.getElementById('profile-avatar').textContent = currentUser.avatar;
            document.getElementById('full-name').value = currentUser.name;
            document.getElementById('email').value = currentUser.email;
            
            // Mostrar dashboard y ocultar registro
            registerPage.style.display = 'none';
            dashboard.style.display = 'block';
        });

        // Logout
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            currentUser = null;
            dashboard.style.display = 'none';
            loginPage.style.display = 'flex';
            // Resetear formularios
            loginForm.reset();
            registerForm.reset();
        });

        // Navegación del menú
        menuLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover clase active de todos los enlaces
                menuLinks.forEach(l => l.classList.remove('active'));
                // Agregar clase active al enlace clickeado
                this.classList.add('active');
                
                // Ocultar todas las secciones
                pageSections.forEach(section => {
                    section.classList.remove('active');
                });
                
                // Mostrar la sección correspondiente
                const pageId = this.getAttribute('data-page');
                document.getElementById(pageId).classList.add('active');
            });
        });

        // Cambio de contraseña
        changePasswordBtn.addEventListener('click', function() {
            changePasswordModal.style.display = 'flex';
        });

        cancelPasswordBtn.addEventListener('click', function() {
            changePasswordModal.style.display = 'none';
            // Limpiar campos
            document.getElementById('current-password').value = '';
            document.getElementById('new-password').value = '';
            document.getElementById('confirm-password').value = '';
        });

        savePasswordBtn.addEventListener('click', function() {
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (!currentPassword || !newPassword || !confirmPassword) {
                alert('Por favor, complete todos los campos.');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                alert('Las contraseñas nuevas no coinciden.');
                return;
            }
            
            // Simular cambio de contraseña exitoso
            alert('Contraseña cambiada exitosamente.');
            changePasswordModal.style.display = 'none';
            
            // Limpiar campos
            document.getElementById('current-password').value = '';
            document.getElementById('new-password').value = '';
            document.getElementById('confirm-password').value = '';
        });

        // Subida de archivos
        browseFilesBtn.addEventListener('click', function() {
            fileInput.click();
        });

        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                handleFileUpload(this.files[0]);
            }
        });

        // Arrastrar y soltar archivos
        dropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '#f0f8ff';
        });

        dropZone.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
        });

        dropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            
            if (e.dataTransfer.files.length > 0) {
                handleFileUpload(e.dataTransfer.files[0]);
            }
        });

        function handleFileUpload(file) {
            // Validar tipo de archivo
            if (!file.name.match(/\.(xlsx|xls)$/)) {
                alert('Por favor, seleccione un archivo Excel válido (.xlsx o .xls).');
                return;
            }
            
            // Validar tamaño (10MB máximo)
            if (file.size > 10 * 1024 * 1024) {
                alert('El archivo es demasiado grande. El tamaño máximo permitido es 10MB.');
                return;
            }
            
            // Simular subida y procesamiento
            uploadStatus.textContent = `Procesando archivo: ${file.name}...`;
            
            setTimeout(() => {
                uploadStatus.textContent = `Archivo "${file.name}" procesado exitosamente.`;
                aiInsights.innerHTML = `
                    <div class="alert alert-info">
                        <p><strong>Análisis de datos completado:</strong> Se detectaron 3 estudiantes en riesgo académico.</p>
                    </div>
                    <div class="alert alert-info">
                        <p><strong>Recomendación:</strong> Verificar la consistencia de los datos de asistencia para 2 estudiantes.</p>
                    </div>
                    <div class="alert alert-info">
                        <p><strong>Calidad de datos:</strong> 98% de los registros están completos y válidos.</p>
                    </div>
                `;
            }, 2000);
        }

        // Generar reportes
        generateReportBtn.addEventListener('click', function() {
            const reportType = document.getElementById('report-type').value;
            const endDate = document.getElementById('end-date').value;
            
            if (!reportType) {
                alert('Por favor, seleccione un tipo de reporte.');
                return;
            }
            
            // Simular generación de reporte
            alert(`Generando reporte de tipo: ${reportType}${endDate ? ` hasta ${endDate}` : ''}. Esto puede tomar unos segundos...`);
            
            // Simular procesamiento
            setTimeout(() => {
                alert('Reporte generado exitosamente. Puede verlo en la lista de reportes recientes.');
            }, 1500);
        });

        resetFiltersBtn.addEventListener('click', function() {
            document.getElementById('report-type').value = '';
            document.getElementById('end-date').value = '';
        });

        // Guardar perfil
        saveProfileBtn.addEventListener('click', function() {
            const fullName = document.getElementById('full-name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            
            if (!fullName || !email) {
                alert('Por favor, complete al menos el nombre y el correo electrónico.');
                return;
            }
            
            // Actualizar información del usuario
            currentUser.name = fullName;
            currentUser.email = email;
            
            // Actualizar en la interfaz
            document.getElementById('user-name').textContent = fullName;
            document.getElementById('user-avatar').textContent = fullName.split(' ').map(n => n[0]).join('').toUpperCase();
            document.getElementById('profile-avatar').textContent = fullName.split(' ').map(n => n[0]).join('').toUpperCase();
            
            alert('Perfil actualizado exitosamente.');
        });
    </script>
</body>
</html>