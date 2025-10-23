<?php

namespace App\Http\Controllers;

use App\Models\Produccion;
use Illuminate\Http\Request;

class ProduccionController extends Controller
{
    public function index()
    {
        return response()->json(Produccion::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'producto' => 'required|string|max:255',
            'cantidad' => 'required|integer|min:1',
            'estado' => 'required|string|max:100',
            'responsable' => 'required|string|max:255',
        ]);

        $produccion = Produccion::create($validated);
        return response()->json($produccion, 201);
    }

    public function show(Produccion $produccion)
    {
        return response()->json($produccion);
    }

    public function update(Request $request, Produccion $produccion)
    {
        $produccion->update($request->all());
        return response()->json($produccion);
    }

    public function destroy(Produccion $produccion)
    {
        $produccion->delete();
        return response()->noContent();
    }
}
