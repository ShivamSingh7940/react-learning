import { useState } from "react";
import DataTable from "react-data-table-component";
import CheckTable from "../dashboard/components/CheckTable";

const PatientManagement = () => {
  const [patients, setPatients] = useState([
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      mobile: "1234567890",
      service: "Checkup",
      amount: 500,
      paidAmount: 300,
      status: "Pending",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    service: "",
    amount: "",
    paidAmount: "",
  });

  const handleAddPatient = () => {
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.mobile || !formData.service) {
      alert("Please fill required fields!");
      return;
    }

    const newPatient = {
      id: patients.length + 1,
      ...formData,
      status: formData.amount - formData.paidAmount > 0 ? "Pending" : "Paid",
    };

    setPatients([...patients, newPatient]);
    setShowForm(false);
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      service: "",
      amount: "",
      paidAmount: "",
    });
  };

  const columns = [
    { name: "First Name", selector: (row) => row.firstName, sortable: true },
    { name: "Last Name", selector: (row) => row.lastName, sortable: true },
    { name: "Mobile", selector: (row) => row.mobile },
    { name: "Service", selector: (row) => row.service },
    { name: "Amount", selector: (row) => row.amount },
    { name: "Paid Amount", selector: (row) => row.paidAmount },
    {
      name: "Pending Amount",
      selector: (row) => row.amount - row.paidAmount,
    },
    {
      name: "Status",
      selector: (row) => row.status,
      cell: (row) => (
        <span
          className={`px-2 py-1 text-white rounded ${
            row.status === "Paid" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="mt-5">
      <div className="w-full h-full overflow-auto">
        <div className="min-h-screen">
          <div className="mx-auto bg-white shadow-lg rounded-lg p-6">
            {!showForm ? (
              <>
                {/* Patient Table */}
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-700">Patients</h2>
                  <button
                    onClick={handleAddPatient}
                    className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:scale-105"
                  >
                    Add New Patient
                  </button>
                </div>
                <CheckTable columns={columns} data={patients} pagination striped />
              </>
            ) : (
              <>
                {/* Add Patient Form */}
                <h2 className="text-2xl font-bold text-gray-700 mb-4">
                  Add New Patient
                </h2>
                <form 
  onSubmit={handleSubmit} 
  className="bg-white dark:bg-gray-900 shadow-lg rounded-xl p-8 w-full max-w-md mx-auto"
>
  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white text-center mb-6">
    Add New Patient
  </h3>

  {/* First Name */}
  <div className="mb-4">
    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      First Name <span className="text-red-500">*</span>
    </label>
    <input
      type="text"
      id="firstName"
      name="firstName"
      placeholder="Enter first name"
      value={formData.firstName}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
      required
    />
  </div>

  {/* Last Name */}
  <div className="mb-4">
    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Last Name
    </label>
    <input
      type="text"
      id="lastName"
      name="lastName"
      placeholder="Enter last name"
      value={formData.lastName}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
    />
  </div>

  {/* Mobile Number */}
  <div className="mb-4">
    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Mobile No. <span className="text-red-500">*</span>
    </label>
    <input
      type="text"
      id="mobile"
      name="mobile"
      placeholder="Enter mobile number"
      value={formData.mobile}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
      required
    />
  </div>

  {/* Service */}
  <div className="mb-4">
    <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Service <span className="text-red-500">*</span>
    </label>
    <input
      type="text"
      id="service"
      name="service"
      placeholder="Enter service"
      value={formData.service}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
      required
    />
  </div>

  {/* Amount */}
  <div className="mb-4">
    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Amount
    </label>
    <input
      type="number"
      id="amount"
      name="amount"
      placeholder="Enter amount"
      value={formData.amount}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
    />
  </div>

  {/* Paid Amount */}
  <div className="mb-4">
    <label htmlFor="paidAmount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Paid Amount
    </label>
    <input
      type="number"
      id="paidAmount"
      name="paidAmount"
      placeholder="Enter paid amount"
      value={formData.paidAmount}
      onChange={handleChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
    />
  </div>

  {/* Buttons */}
  <div className="flex gap-4 mt-6">
    <button
      type="submit"
      className="w-full py-3 text-lg font-medium text-white bg-green-600 rounded-md transition duration-200 hover:bg-green-700 focus:ring-2 focus:ring-green-400 focus:outline-none dark:bg-green-500 dark:hover:bg-green-600"
    >
      Add Patient
    </button>
    <button
      type="button"
      onClick={() => setShowForm(false)}
      className="w-full py-3 text-lg font-medium text-gray-700 bg-gray-200 rounded-md transition duration-200 hover:bg-gray-300 focus:ring-2 focus:ring-gray-400 focus:outline-none dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
    >
      Cancel
    </button>
  </div>
</form>

              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientManagement;
