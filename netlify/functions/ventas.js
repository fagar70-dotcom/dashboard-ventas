exports.handler = async (event) => {
  const { desde, hasta } = event.queryStringParameters || {};
  if (!desde || !hasta) {
    return { statusCode: 400, body: "Faltan parámetros" };
  }

  const url = `https://lsmcp.osweb.com.ar/ventas/unidades-por-sucursal-tipo?fecha_desde=${desde}&fecha_hasta=${hasta}`;

  try {
    const r = await fetch(url);
    const data = await r.text();
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: data
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
