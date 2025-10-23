import React from "react";
import axiosClient from "../../api/axiosClient";

export default function inventario() {
  return (
    <div className="p-6">
      <h1>Gestión de Inventario</h1>
      <p>Consulta, actualiza y controla las existencias de los productos.</p>

      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Cantidad</th>
            <th>Ubicación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>I001</td>
            <td>Taza personalizada</td>
            <td>Regalos</td>
            <td>120</td>
            <td>Almacén Central</td>
          </tr>
          <tr>
            <td>I002</td>
            <td>Playera estampada</td>
            <td>Textil</td>
            <td>85</td>
            <td>Depósito B</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
