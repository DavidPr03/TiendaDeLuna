<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use Illuminate\Http\Request;

class PedidoController extends Controller
{
    public function index()
    {
        return response()->json(Pedido::with('detalles.producto')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'cliente' => 'required|string|max:255',
            'total' => 'required|numeric|min:0',
            'estado' => 'nullable|string|max:100',
            'detalles' => 'required|array|min:1',
            'detalles.*.producto_id' => 'required|exists:productos,id',
            'detalles.*.cantidad' => 'required|integer|min:1',
            'detalles.*.precio_unitario' => 'required|numeric|min:0',
        ]);

        $pedido = Pedido::create([
            'cliente' => $validated['cliente'],
            'total' => $validated['total'],
            'estado' => $validated['estado'] ?? 'pendiente',
        ]);

        $pedido->detalles()->createMany($validated['detalles']);

        return response()->json($pedido->load('detalles.producto'), 201);
    }

    public function show(Pedido $pedido)
    {
        return response()->json($pedido->load('detalles.producto'));
    }

    public function update(Request $request, Pedido $pedido)
    {
        $pedido->update($request->only(['estado']));
        return response()->json($pedido);
    }

    public function destroy(Pedido $pedido)
    {
        $pedido->delete();
        return response()->noContent();
    }
}
