export default function Instructions() {
  return (
    <div className="bg-blue-100 border border-blue-300 text-blue-900 p-4 rounded-lg mb-6 max-w-4xl mx-auto">
      <h2 className="font-bold mb-2">Cómo usar la app</h2>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li>Sube un archivo <strong>.xlsx</strong> con tus datos.</li>
        <li>Filtra escribiendo en el campo de búsqueda.</li>
        <li>Haz clic en los encabezados para ordenar columnas.</li>
        <li>Selecciona filas con los checkboxes.</li>
        <li>Presiona <strong>Exportar CSV</strong> para descargar las filas seleccionadas.</li>
        <li>Navega entre páginas si hay muchos datos.</li>
        <li>Las filas con valores mayores a 90 se resaltan en verde.</li>
      </ul>
    </div>
  );
}
