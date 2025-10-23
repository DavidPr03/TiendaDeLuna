<?php

namespace App\Http\Controllers;

use App\Models\Inventario;
use Illuminate\Http\Request;

class InventarioController extends Controller
{
    public function index()
    {
        return response()->json(Inventario::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'producto' => 'required|string|max:255',
            'categoria' => 'nullable|string|max:255',
            'cantidad' => 'required|integer|min:0',
            'ubicacion' => 'nullable|string|max:255',
        ]);

        $inventario = Inventario::create($validated);
        return response()->json($inventario, 201);
    }

    public function show(Inventario $inventario)
    {
        return response()->json($inventario);
    }

    public function update(Request $request, Inventario $inventario)
    {
        $inventario->update($request->all());
        return response()->json($inventario);
    }

    public function destroy(Inventario $inventario)
    {
        $inventario->delete();
        return response()->noContent();
    }
}
