<?php

namespace App\Http\Controllers;

use App\Models\Distribucion;
use Illuminate\Http\Request;

class DistribucionController extends Controller
{
    public function index()
    {
        return response()->json(Distribucion::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'destino' => 'required|string|max:255',
            'transportista' => 'required|string|max:255',
            'estado' => 'required|string|max:100',
            'fecha_entrega' => 'nullable|date',
        ]);

        $distribucion = Distribucion::create($validated);
        return response()->json($distribucion, 201);
    }

    public function show(Distribucion $distribucion)
    {
        return response()->json($distribucion);
    }

    public function update(Request $request, Distribucion $distribucion)
    {
        $distribucion->update($request->all());
        return response()->json($distribucion);
    }

    public function destroy(Distribucion $distribucion)
    {
        $distribucion->delete();
        return response()->noContent();
    }
}
