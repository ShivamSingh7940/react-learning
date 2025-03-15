import { useState } from "react";
import DataTable from "react-data-table-component";
import CheckTable from "../dashboard/components/CheckTable";

const Branches = () => {
  const [branches, setBranches] = useState([
    { id: 1, name: "AV", country: "India", status: "Active" },
  ]);
  // const [search, setSearch] = useState("");
  const [filteredBranches, setFilteredBranches] = useState(branches);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", country: "", status: "Active" });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.country) return alert("Please fill all fields!");
    const newBranch = { id: branches.length + 1, ...formData };
    const updatedBranches = [...branches, newBranch];
    setBranches(updatedBranches);
    setFilteredBranches(updatedBranches);
    setFormData({ name: "", country: "", status: "Active" });
    setShowForm(false);
  };

  // const handleSearch = (e) => {
  //   const value = e.target.value.toLowerCase();
  //   setSearch(value);
  //   const filtered = branches.filter(
  //     (branch) =>
  //       branch.name.toLowerCase().includes(value) ||
  //       branch.country.toLowerCase().includes(value)
  //   );
  //   setFilteredBranches(filtered);
  // };

  const columns = [
    { name: "ID", selector: (row) => row.id, sortable: true },
    { name: "Branch Name", selector: (row) => row.name, sortable: true },
    { name: "Country", selector: (row) => row.country, sortable: true },
    {
      name: "Status",
      selector: (row) => row.status,
      cell: (row) => (
        <span className={`px-3 py-1 rounded-full text-white ${row.status === "Active" ? "bg-green-500" : "bg-red-500"}`}>
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="mt-5">
      <div className="w-full h-full overflow-auto">
        <div className="min-h-screen">
          <div className="mx-auto bg-white shadow-lg rounded-lg p-6 ">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-700">Branches</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg transition-transform transform hover:scale-105"
              >
                {showForm ? "Close Form" : "Add New Branch"}
              </button>
            </div>
            <div className="mb-6 p-4 bg-gray-50 border rounded-lg">
              {/* <h3 className="text-lg font-semibold text-gray-700 mb-2">Branch Name</h3> */}
              <form 
  onSubmit={handleSubmit} 
  className="space-y-6 bg-white dark:bg-navy-900 shadow-md rounded-lg p-6 w-full max-w-md mx-auto"
>
  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white text-center">
    Add New Branch
  </h3>

  {/* Branch Name */}
  <div>
    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Branch Name
    </label>
    <input
      type="text"
      id="name"
      name="name"
      placeholder="Enter branch name"
      value={formData.name}
      onChange={handleInputChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
    />
  </div>

  {/* Country */}
  <div>
    <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Country
    </label>
    <input
      type="text"
      id="country"
      name="country"
      placeholder="Enter country"
      value={formData.country}
      onChange={handleInputChange}
      className="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-white"
    />
  </div>

  {/* Submit Button */}
  <button
    type="submit"
    className="w-full py-3 text-lg font-medium text-white bg-blue-600 rounded-md transition duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:bg-blue-500 dark:hover:bg-blue-600"
  >
    Add Branch
  </button>
</form>

            </div>
            <div className="mt-4">
              <CheckTable
                columns={columns}
                data={filteredBranches}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15]}
                highlightOnHover
                striped
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branches;