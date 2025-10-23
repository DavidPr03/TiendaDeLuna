import React from "react";
import axiosClient from "../../api/axiosClient";

export default function proveedores() {
  return (
    <div className="p-6">
      <h1>Gestión de Proveedores</h1>
      <p>
        Administra la información de los proveedores, sus productos y los
        contactos principales.
      </p>

      <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Proveedor</th>
            <th>Contacto</th>
            <th>Teléfono</th>
            <th>Producto Suministrado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>P001</td>
            <td>Arte Sublime</td>
            <td>María López</td>
            <td>555-123-4567</td>
            <td>Tazas de cerámica</td>
          </tr>
          <tr>
            <td>P002</td>
            <td>Print Studio MX</td>
            <td>Carlos Ramírez</td>
            <td>555-987-6543</td>
            <td>Playeras personalizables</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
