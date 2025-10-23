<?php

namespace App\Http\Controllers;

use App\Models\Venta;
use Illuminate\Http\Request;

class VentaController extends Controller
{
    public function index()
    {
        return response()->json(Venta::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'cliente' => 'required|string|max:255',
            'producto' => 'required|string|max:255',
            'monto' => 'required|numeric|min:0',
            'estado' => 'required|string|max:100',
        ]);

        $venta = Venta::create($validated);
        return response()->json($venta, 201);
    }

    public function show(Venta $venta)
    {
        return response()->json($venta);
    }

    public function update(Request $request, Venta $venta)
    {
        $venta->update($request->all());
        return response()->json($venta);
    }

    public function destroy(Venta $venta)
    {
        $venta->delete();
        return response()->noContent();
    }
}
