import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get("/ventas")
      .then((response) => {
        setVentas(response.data);
      })
      .catch((error) => {
        console.error("❌ Error al cargar ventas:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <h1>Gestión de Ventas</h1>
      <p>Consulta los pedidos, montos y estados de pago.</p>

      {loading ? (
        <p>Cargando ventas...</p>
      ) : ventas.length === 0 ? (
        <p>No hay ventas registradas.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
          <thead>
            <tr>
              <th>ID Venta</th>
              <th>Cliente</th>
              <th>Producto</th>
              <th>Monto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((venta) => (
              <tr key={venta.id}>
                <td>{venta.id}</td>
                <td>{venta.cliente}</td>
                <td>{venta.producto}</td>
                <td>${venta.monto}</td>
                <td>{venta.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
