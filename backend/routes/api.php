<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\{
    // --- CSM (Gestión Interna) ---
    InventarioController,
    ProduccionController,
    DistribucionController,
    ProveedorController,
    VentaController,

    // --- Catálogo y Reseñas ---
    ProductoController,
    ResenaController,
    PedidoController,

    // --- Usuarios (opcional) ---
    UserController,
    AuthController
};

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Aquí defines todas las rutas de tu API REST.
| Estas rutas serán accedidas desde el frontend React.
| Ejemplo: http://localhost:8000/api/inventarios
|
*/

// ======================================================================
// 🧰 MÓDULOS DEL PANEL CSM
// ======================================================================
Route::apiResources([
    'inventarios'    => InventarioController::class,
    'producciones'   => ProduccionController::class,
    'distribuciones' => DistribucionController::class,
    'proveedores'    => ProveedorController::class,
    'ventas'         => VentaController::class,
]);

// ======================================================================
// 🛍️ CATÁLOGO DE PRODUCTOS Y RESEÑAS
// ======================================================================
Route::apiResource('productos', ProductoController::class);
Route::apiResource('resenas', ResenaController::class);
Route::apiResource('pedidos', PedidoController::class);

// ======================================================================
// 👤 AUTENTICACIÓN Y USUARIOS (opcional)
// ======================================================================

// ⚠️ Solo si usas Laravel Sanctum o Breeze
// Instálalo con: composer require laravel/sanctum && php artisan migrate
// Luego descomenta estas rutas

/*
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout']);
});

// Rutas públicas de autenticación
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
*/

// ======================================================================
// 🚀 RUTA DE PRUEBA (opcional)
// ======================================================================
Route::get('/', function () {
    return response()->json([
        'message' => 'API Laravel funcionando correctamente 🚀',
        'version' => app()->version(),
    ]);
});
