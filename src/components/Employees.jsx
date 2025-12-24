import React, { useContext } from "react";
import EmployeeTable from "./EmployeeTable";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Employees = () => {
    const { getEmployees, search, setSearch, isLoading } = useContext(StoreContext);

    return (
        <div className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
                <div className="flex w-full sm:w-auto gap-3 items-center">
                    <form onSubmit={(e) => { e.preventDefault(); getEmployees({ page: 1, search }); }} className="flex gap-2 w-full items-center">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search employees..."
                            className="flex-grow sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        
                       
                    </form>
                    <Link to="/add-employee" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200">
                        Add Employee
                    </Link>
                </div>
            </div>
            <EmployeeTable />
        </div>
    );
};

export default Employees;
