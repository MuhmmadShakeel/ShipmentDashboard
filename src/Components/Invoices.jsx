import React, { useMemo, useState } from "react";
import {
  Pencil,
  Trash2,
  FileText,
  X,
  Download,
  Plus,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ▶️ Seed data
const seedShipments = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  customerName: ["John Doe", "Alice Smith", "Michael Lee", "Emma Johnson"][i % 4],
  service: ["Express", "Standard", "Economy"][i % 3],
  receiver: ["John Doe", "Alice Smith", "Michael Lee", "Emma Johnson"][i % 4],
  address: `${Math.floor(Math.random() * 999)} Example St`,
  city: ["New York", "Chicago", "Los Angeles", "San Francisco"][i % 4],
  expense: ["Shipping Fee", "Customs", "Insurance"][i % 3],
  amount: (50 + Math.floor(Math.random() * 200)).toFixed(2),
}));

const SERVICES = ["Express", "Standard", "Economy"];
const EXPENSES = ["Shipping Fee", "Customs", "Insurance"];
const CITIES = ["New York", "Chicago", "Los Angeles", "San Francisco"];

function Invoices() {
  // Table data & search
  const [rows, setRows] = useState(seedShipments);
  const [search, setSearch] = useState("");

  // Modals
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Current row + edit form
  const [current, setCurrent] = useState(null);
  const [form, setForm] = useState({
    id: "",
    customerName: "",
    service: SERVICES[0],
    receiver: "",
    address: "",
    city: CITIES[0],
    expense: EXPENSES[0],
    amount: "0.00",
  });

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  const totalInvoices = rows.length;
  const totalExpense = useMemo(
    () => rows.reduce((acc, r) => acc + parseFloat(r.amount), 0),
    [rows]
  );
  const averageExpense = totalInvoices ? (totalExpense / totalInvoices) : 0;

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Apply sorting and filtering
  const filtered = useMemo(() => {
    let sortableItems = [...rows];
    
    // Apply search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      sortableItems = sortableItems.filter((row) =>
        Object.values(row).some((v) => v.toString().toLowerCase().includes(q))
      );
    }
    
    // Apply sorting
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return sortableItems;
  }, [rows, search, sortConfig]);

  // Handlers
  const openEdit = (row) => {
    setCurrent(row);
    setForm({ ...row });
    setIsCreating(false);
    setEditOpen(true);
  };

  const openCreate = () => {
    const newId = Math.max(0, ...rows.map(r => r.id)) + 1;
    setForm({
      id: newId,
      customerName: "",
      service: SERVICES[0],
      receiver: "",
      address: "",
      city: CITIES[0],
      expense: EXPENSES[0],
      amount: "0.00"
    });
    setIsCreating(true);
    setEditOpen(true);
  };

  const openDelete = (row) => {
    setCurrent(row);
    setDeleteOpen(true);
  };

  const closeModals = () => {
    setEditOpen(false);
    setDeleteOpen(false);
    setCurrent(null);
    setIsCreating(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "amount" ? value.replace(/[^\d.]/g, "") : value }));
  };

  const handleSave = () => {
    if (isCreating) {
      // Add new invoice
      setRows(prev => [...prev, { ...form, amount: Number(form.amount || 0).toFixed(2) }]);
    } else {
      // Update existing invoice
      setRows((prev) =>
        prev.map((r) =>
          r.id === form.id ? { ...r, ...form, amount: Number(form.amount || 0).toFixed(2) } : r
        )
      );
    }
    closeModals();
  };

  const handleConfirmDelete = () => {
    if (!current) return;
    setRows((prev) => prev.filter((r) => r.id !== current.id));
    closeModals();
  };

  // Sort indicator component
  const SortIndicator = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return <ChevronDown size={14} className="opacity-30" />;
    
    return sortConfig.direction === 'ascending' 
      ? <ChevronUp size={14} className="text-[#1A77D2]" /> 
      : <ChevronDown size={14} className="text-[#1A77D2]" />;
  };

  return (
    <div className="min-h-screen p-4 md:p-6 bg-gray-50">
      {/* Heading */}
      <h1 className="text-2xl md:text-3xl font-bold text-center text-[#1A77D2] mb-6">
        Invoices Management Dashboard
      </h1>

      {/* Summary Cards with colored backgrounds */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 md:p-6 rounded-xl shadow">
          <h2 className="text-sm md:text-base font-medium text-gray-600">Total Invoices</h2>
          <p className="text-2xl md:text-3xl font-bold text-[#1A77D2]">{totalInvoices}</p>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 md:p-6 rounded-xl shadow">
          <h2 className="text-sm md:text-base font-medium text-gray-600">Total Expense</h2>
          <p className="text-2xl md:text-3xl font-bold text-green-600">${totalExpense.toFixed(2)}</p>
        </div>
        <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 md:p-6 rounded-xl shadow">
          <h2 className="text-sm md:text-base font-medium text-gray-600">Average Expense</h2>
          <p className="text-2xl md:text-3xl font-bold text-red-600">${averageExpense.toFixed(2)}</p>
        </div>
      </div>

      {/* Header with search and action buttons */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoices..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 placeholder:text-gray-400
                       hover:border-[#1E88E5] focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition shadow-sm"
          />
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={openCreate}
            className="w-full md:w-auto px-4 py-2.5 rounded-lg bg-[#1E88E5] text-white font-medium
                       hover:bg-[#1874c6] transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md text-sm"
          >
            <Plus size={16} />
            <span>Add Invoice</span>
          </button>
          <button
            onClick={() => {}}
            className="w-full md:w-auto px-4 py-2.5 rounded-lg bg-[#5E35B1] text-white font-medium
                       hover:bg-[#4a248f] transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md text-sm"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Desktop Table View (hidden on mobile) */}
      <div className="hidden md:block bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-4 py-3 text-left font-semibold text-gray-700 text-sm cursor-pointer"
                  onClick={() => handleSort('id')}
                >
                  <div className="flex items-center gap-1">
                    <span>Invoice #</span>
                    <SortIndicator columnKey="id" />
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left font-semibold text-gray-700 text-sm cursor-pointer"
                  onClick={() => handleSort('customerName')}
                >
                  <div className="flex items-center gap-1">
                    <span>Customer</span>
                    <SortIndicator columnKey="customerName" />
                  </div>
                </th>
                <th 
                  className="px-4 py-3 text-left font-semibold text-gray-700 text-sm cursor-pointer"
                  onClick={() => handleSort('service')}
                >
                  <div className="flex items-center gap-1">
                    <span>Service</span>
                    <SortIndicator columnKey="service" />
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">
                  Receiver
                </th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm hidden lg:table-cell">
                  Address
                </th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">
                  City
                </th>
                <th 
                  className="px-4 py-3 text-left font-semibold text-gray-700 text-sm cursor-pointer"
                  onClick={() => handleSort('amount')}
                >
                  <div className="flex items-center gap-1">
                    <span>Amount</span>
                    <SortIndicator columnKey="amount" />
                  </div>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((row) => (
                  <tr
                    key={row.id}
                    className="border-t border-gray-200 hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-4 py-3 align-middle font-medium text-[#1E88E5] text-sm">
                      INV-{row.id.toString().padStart(4, '0')}
                    </td>
                    <td className="px-4 py-3 align-middle text-sm font-medium text-gray-800">
                      {row.customerName}
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <span className="px-2 py-1 rounded-full bg-blue-100 text-[#1E88E5] text-xs font-medium">
                        {row.service}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-middle text-sm text-gray-700">
                      {row.receiver}
                    </td>
                    <td className="px-4 py-3 align-middle text-sm text-gray-600 hidden lg:table-cell truncate max-w-xs">
                      {row.address}
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <span className="px-2 py-1 rounded-full bg-purple-100 text-[#5E35B1] text-xs font-medium">
                        {row.city}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex flex-col">
                        <span className="font-medium text-[#5E35B1] flex-nowrap text-xs">
                          {row.expense}
                        </span>
                        <span className="text-[#1E88E5] font-bold flex-nowrap text-sm">
                          ${row.amount}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(row)}
                          className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1E88E5] transition-all duration-200"
                          title="Update Invoice"
                          aria-label={`Update invoice ${row.id}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => openDelete(row)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-all duration-200"
                          title="Delete Invoice"
                          aria-label={`Delete invoice ${row.id}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FileText size={32} className="text-gray-300" />
                      <p className="text-sm font-medium">No invoices found</p>
                      <p className="text-xs">Try a different search term or create a new invoice</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View (visible only on mobile) */}
      <div className="md:hidden space-y-4">
        {filtered.length > 0 ? (
          filtered.map((row) => (
            <div key={row.id} className="bg-white p-4 rounded-xl shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-[#1E88E5]">INV-{row.id.toString().padStart(4, '0')}</h3>
                  <p className="text-sm font-medium text-gray-800">{row.customerName}</p>
                </div>
                <span className="px-2 py-1 rounded-full bg-blue-100 text-[#1E88E5] text-xs font-medium">
                  {row.service}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                <div>
                  <p className="text-xs text-gray-500">Receiver</p>
                  <p className="font-medium">{row.receiver}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">City</p>
                  <p className="font-medium">{row.city}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Address</p>
                  <p className="font-medium truncate">{row.address}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Expense</p>
                  <p className="font-medium">{row.expense}</p>
                </div>
              </div>
              
              <div className="flex justify-between items-center border-t pt-3">
                <div>
                  <p className="text-xs text-gray-500">Amount</p>
                  <p className="font-bold text-[#1E88E5]">${row.amount}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(row)}
                    className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1E88E5] transition-all duration-200"
                    title="Update Invoice"
                    aria-label={`Update invoice ${row.id}`}
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => openDelete(row)}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-all duration-200"
                    title="Delete Invoice"
                    aria-label={`Delete invoice ${row.id}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
            <div className="flex flex-col items-center justify-center gap-2">
              <FileText size={32} className="text-gray-300" />
              <p className="text-sm font-medium">No invoices found</p>
              <p className="text-xs">Try a different search term or create a new invoice</p>
            </div>
          </div>
        )}
      </div>

      {/* ===== Edit/Create Modal ===== */}
      {editOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div 
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b bg-white">
              <h3 className="text-lg font-semibold text-gray-800">
                {isCreating ? "Create New Invoice" : `Update Invoice INV-${form.id.toString().padStart(4, '0')}`}
              </h3>
              <button
                onClick={closeModals}
                className="p-1 rounded-full hover:bg-gray-100 transition"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Customer Name *
                  </label>
                  <input
                    name="customerName"
                    value={form.customerName}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                    placeholder="Enter customer name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Type *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Receiver Name *
                  </label>
                  <input
                    name="receiver"
                    value={form.receiver}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                    placeholder="Enter receiver name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                    placeholder="Enter address"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expense Type *
                  </label>
                  <select
                    name="expense"
                    value={form.expense}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                  >
                    {EXPENSES.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount ($) *
                  </label>
                  <input
                    name="amount"
                    value={form.amount}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/30 outline-none transition text-sm"
                    placeholder="0.00"
                    inputMode="decimal"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50 sticky bottom-0">
              <button
                onClick={closeModals}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-medium text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-[#1E88E5] text-white hover:bg-[#1874c6] transition font-medium text-sm"
              >
                {isCreating ? "Create Invoice" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Delete Modal ===== */}
      {deleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div 
            className="relative z-10 w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b bg-red-100">
              <h3 className="text-lg font-semibold text-red-700">Delete Invoice</h3>
              <button
                onClick={closeModals}
                className="p-1 rounded-full hover:bg-red-200 transition"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-5">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full bg-red-100 text-red-600">
                  <Trash2 size={24} />
                </div>
              </div>
              <p className="text-gray-700 text-center text-sm">
                Are you sure you want to delete invoice{" "}
                <span className="font-semibold text-[#1E88E5]">
                  INV-{current?.id.toString().padStart(4, '0')}
                </span>{" "}
                for customer{" "}
                <span className="font-medium text-gray-800">{current?.customerName}</span>?
              </p>
              <p className="text-red-500 font-medium text-center mt-3 text-xs">
                This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50">
              <button
                onClick={closeModals}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-medium text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition font-medium text-sm"
              >
                Delete Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Invoices;