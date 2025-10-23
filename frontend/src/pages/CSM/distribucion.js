import React from "react";
import axiosClient from "../../api/axiosClient";


export default function distribucion() {
  return (
    <div className="p-6">
      <h1>Gestión de Distribución y Entregas</h1>
      <p>Supervisa los envíos, transportistas y tiempos de entrega.</p>

      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID Envío</th>
            <th>Destino</th>
            <th>Transportista</th>
            <th>Estado</th>
            <th>Fecha de Entrega</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>D001</td>
            <td>Ciudad de México</td>
            <td>LogiFast</td>
            <td>En tránsito</td>
            <td>15/10/2025</td>
          </tr>
          <tr>
            <td>D002</td>
            <td>Guadalajara</td>
            <td>Envíos Rápidos</td>
            <td>Entregado</td>
            <td>12/10/2025</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
