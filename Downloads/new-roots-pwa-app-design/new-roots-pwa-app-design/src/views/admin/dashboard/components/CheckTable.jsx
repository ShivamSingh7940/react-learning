import React, { useState } from "react";
import DataTable from "react-data-table-component";
import Card from "components/card";
import tableData from "../variables/tableDataCheck.json";


const columns = [
  { name: "First Name", selector: (row) => row.firstName, sortable: true },
  { name: "Last Name", selector: (row) => row.lastName, sortable: true },
  { name: "Mobile", selector: (row) => row.mobile, sortable: true },
  { name: "Service", selector: (row) => row.service, sortable: true },
  { name: "Amount ($)", selector: (row) => `$${row.amount}`, sortable: true },
  { name: "Paid Amount ($)", selector: (row) => `$${row.paidAmount}`, sortable: true },
  { name: "Pending Amount ($)", selector: (row) => `$${row.pendingAmount}`, sortable: true },
  { 
    name: "Status", 
    selector: (row) => row.status, 
    sortable: true,
    cell: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
        row.status === "Paid" ? "bg-green-500 text-white dark:bg-green-700 dark:text-green-200" :
        row.status === "In Progress" ? "bg-yellow-500 text-white dark:bg-yellow-700 dark:text-yellow-200" :
        "bg-red-500 text-white dark:bg-red-700 dark:text-red-200"}`}>
        {row.status}
      </span>
    )
  },
];

function CheckTable() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = tableData.filter((row) =>
    Object.values(row).join(" ").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card extra="w-full h-full sm:overflow-auto px-6 pb-6">
      <header className="relative flex flex-col sm:flex-row items-center justify-between pt-4">
        <h2 className="text-xl font-bold text-navy-700 dark:text-white">Patients Table</h2>
        <input
          type="text"
          placeholder="Search Patients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="mt-2 sm:mt-0 p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white"
        />
      </header>
      
      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filteredData}
          pagination
          paginationPerPage={5}
          paginationRowsPerPageOptions={[5, 10, 15]}
          highlightOnHover
          striped
          customStyles={{
            rows: {
              style: {
                backgroundColor: "white",
                color: "black",
                '.dark &': {
                  backgroundColor: "#1a202c",
                  color: "white",
                }
              }
            },
            headCells: {
              style: {
                backgroundColor: "#e2e8f0",
                color: "#1a202c",
                fontWeight: "bold",
                '.dark &': {
                  backgroundColor: "#2d3748",
                  color: "white"
                }
              }
            },
            pagination: {
              style: {
                backgroundColor: "#f8f9fa",
                color: "#333",
                borderTop: "1px solid #e0e0e0",
                paddingBottom: "16px",
                '.dark &': {
                  backgroundColor: "#1a202c",
                  color: "white",
                  borderTop: "1px solid #2d3748",
                  paddingBottom: "16px"
                }
              },
              pageButtonsStyle: {
                color: "#333",
                fill: "#333",
                '&:hover': {
                  color: "#000",
                  fill: "#000",
                },
                '.dark &': {
                  color: "white",
                  fill: "white",
                  '&:hover': {
                    color: "#ddd",
                    fill: "#ddd",
                  }
                }
              }
            }
          }}
        />
      </div>
    </Card>
  );
}

export default CheckTable;
