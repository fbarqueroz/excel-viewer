import { useState } from "react";
import FileUploader from "./components/FileUploader";
import DataTable from "./components/DataTable";
// import DataChart from "./components/DataChart";
import Instructions from "./components/Instructions";

function App() {
  const [excelData, setExcelData] = useState([]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 p-6 font-sans">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Lector de Excel en React
      </h1>

      <Instructions />

      <div className="bg-gray-100 p-6 rounded-lg shadow-md mb-6 w-full max-w-4xl">
        <FileUploader onDataLoaded={setExcelData} />
      </div>

      {excelData.length > 0 && (
        <div className="w-full max-w-4xl">
          <DataTable data={excelData} />
        </div>
      )}

      {/* {excelData.length > 0 && (
        <div className="w-full max-w-4xl mt-6">
          <DataChart data={excelData} valueKey="Puntaje" />
        </div>
      )} */}
    </div>
  );
}


export default App;
