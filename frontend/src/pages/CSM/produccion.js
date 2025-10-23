import React from "react";
import axiosClient from "../../api/axiosClient";

export default function produccion() {
  return (
    <div className="p-6">
      <h1>Control de Producción</h1>
      <p>Monitorea el estado de las órdenes de producción y su avance.</p>

      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID Orden</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Estado</th>
            <th>Responsable</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PR001</td>
            <td>Taza personalizada</td>
            <td>50</td>
            <td>En proceso</td>
            <td>Laura Gómez</td>
          </tr>
          <tr>
            <td>PR002</td>
            <td>Playera con diseño</td>
            <td>30</td>
            <td>Completado</td>
            <td>José Pérez</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
