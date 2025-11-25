import { useState, useMemo } from "react";

export default function DataTable({ data }) {
  const [filter, setFilter] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  const rowsPerPage = 5;

  const columns = data[0] ? Object.keys(data[0]) : [];

  const filteredData = useMemo(() => {
    if (!filter) return data;
    return data.filter(row =>
      columns.some(col =>
        String(row[col]).toLowerCase().includes(filter.toLowerCase())
      )
    );
  }, [data, filter, columns]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredData, sortConfig]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSort = (col) => {
    let direction = "asc";
    if (sortConfig.key === col && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key: col, direction });
  };

  const toggleRowSelection = (index) => {
    const rowIndex = (currentPage - 1) * rowsPerPage + index;
    if (selectedRows.includes(rowIndex)) {
      setSelectedRows(selectedRows.filter(i => i !== rowIndex));
    } else {
      setSelectedRows([...selectedRows, rowIndex]);
    }
  };

  const exportCSV = () => {
    if (selectedRows.length === 0) return;

    const rowsToExport = selectedRows.map(i => sortedData[i]);
    const csvContent = [
      columns.join(","), 
      ...rowsToExport.map(row => columns.map(col => `"${row[col]}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
        <input
          type="text"
          placeholder="Filtrar..."
          className="px-3 py-2 border rounded w-full md:w-1/2"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
          }}
        />
        <button
          onClick={exportCSV}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
          disabled={selectedRows.length === 0}
        >
          Exportar CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2">Seleccionar</th>
              {columns.map(col => (
                <th
                  key={col}
                  className="px-4 py-2 cursor-pointer"
                  onClick={() => handleSort(col)}
                >
                  {col} {sortConfig.key === col ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, i) => {
              const globalIndex = (currentPage - 1) * rowsPerPage + i;
              return (
                <tr
                  key={i}
                  className={`${
                    i % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gray-100 ${Object.values(row).some(val => val > 90) ? "bg-green-100" : ""}`}
                >
                  <td className="px-4 py-2 text-center">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(globalIndex)}
                      onChange={() => toggleRowSelection(i)}
                    />
                  </td>
                  {columns.map(col => (
                    <td key={col} className="px-4 py-2 text-gray-800">
                      {row[col]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-center items-center gap-2">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          ◀
        </button>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          ▶
        </button>
      </div>
    </div>
  );
}