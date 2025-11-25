import * as XLSX from "xlsx/xlsx.mjs";
import * as cpexcel from "xlsx/dist/cpexcel.full.mjs";
XLSX.set_cptable(cpexcel);

export default function FileUploader({ onDataLoaded }) {

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const workbook = XLSX.read(event.target.result, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);
      onDataLoaded(json);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <input 
      type="file" 
      accept=".xlsx, .xls" 
      onChange={handleFile}
    />
  );
}