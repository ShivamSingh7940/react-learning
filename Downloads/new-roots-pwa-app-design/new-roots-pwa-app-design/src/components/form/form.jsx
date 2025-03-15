import React, { useState } from "react";

const PatientForm = () => {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    service: "",
    amount: "",
    paidAmount: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.mobile) {
      alert("Please fill in required fields!");
      return;
    }
    setPatients([...patients, { id: Date.now(), ...formData }]);
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      service: "",
      amount: "",
      paidAmount: "",
      status: "Pending",
    });
  };

  const handleEdit = (id) => {
    const patientToEdit = patients.find((p) => p.id === id);
    setFormData(patientToEdit);
    setPatients(patients.filter((p) => p.id !== id));
  };

  const handleDelete = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4">Patient Management</h2>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="mobile"
            placeholder="Mobile"
            value={formData.mobile}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="service"
            placeholder="Service"
            value={formData.service}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="number"
            name="paidAmount"
            placeholder="Paid Amount"
            value={formData.paidAmount}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mt-4 w-full">
          Add Patient
        </button>
      </form>

      {/* Patient Table */}
      <div className="mt-6 w-full max-w-4xl bg-white p-4 rounded shadow-md">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">ID</th>
              <th className="border p-2">First Name</th>
              <th className="border p-2">Last Name</th>
              <th className="border p-2">Mobile</th>
              <th className="border p-2">Service</th>
              <th className="border p-2">Amount</th>
              <th className="border p-2">Paid</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border">
                <td className="border p-2">{patient.id}</td>
                <td className="border p-2">{patient.firstName}</td>
                <td className="border p-2">{patient.lastName}</td>
                <td className="border p-2">{patient.mobile}</td>
                <td className="border p-2">{patient.service}</td>
                <td className="border p-2">{patient.amount}</td>
                <td className="border p-2">{patient.paidAmount}</td>
                <td className="border p-2">{patient.status}</td>
                <td className="border p-2 flex justify-center gap-2">
                  <button onClick={() => handleEdit(patient.id)} className="bg-green-500 text-white px-2 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(patient.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
            {patients.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center p-4 text-gray-500">
                  No patients added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientForm;