import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Shipment from "./Components/Shipment";
import Invoices from "./Components/Invoices";
import Payments from "./Components/Payments";
import Tracking from "./Components/Tracking";
import User from "./Components/User";
import Reports from "./Components/Reports";
import Analysis from "./Components/Analysis";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-x-hidden">
     
        <Sidebar />

     
        <div className="flex-1 flex flex-col bg-white">
          <Navbar />
          <div className="p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Analysis />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/shipments" element={<Shipment />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/tracking" element={<Tracking/>} />
              <Route path="/users" element={<User/>} />
              <Route path="/reports" element={<Reports/>} />
             
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
