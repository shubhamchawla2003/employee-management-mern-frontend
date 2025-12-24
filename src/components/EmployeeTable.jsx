import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const EmployeeTable = () => {
    const navigate = useNavigate();
    // Get employees from context
    const { employees, deleteEmployee, currentPage, totalPages, totalEmployees, getEmployees, search, limit, isLoading } = useContext(StoreContext);

    const startIndex = (currentPage - 1) * limit;
    const handleDelete = async (id) => {
        try {
            await deleteEmployee(id);
        } catch {
            // error handled in context
        }
    }

    const handleEdit = (id) => {
        navigate(`/edit-employee/${id}`);
    }

    

    const handlePrev = () => {
        if (currentPage > 1) {
            getEmployees({ page: currentPage - 1, search });
        }
    }

    const handleNext = () => {
        if (currentPage < totalPages) {
            getEmployees({ page: currentPage + 1, search });
        }
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            {/* Table Header Stats */}
            <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">
                        Showing <span className="font-semibold text-slate-900">{employees.length}</span> of <span className="font-semibold text-slate-900">{totalEmployees}</span> employees
                    </p>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                            Active: {totalEmployees}
                        </span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gradient-to-r from-slate-50 to-slate-100">
                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                ID
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Email
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Phone
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Department
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {isLoading && employees.length === 0 ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <tr key={`skeleton-${i}`} className="animate-pulse">
                                    <td className="px-6 py-4"><div className="h-4 w-6 bg-slate-200 rounded" /></td>
                                    <td className="px-6 py-4"><div className="h-8 w-32 bg-slate-200 rounded-full" /></td>
                                    <td className="px-6 py-4"><div className="h-4 w-48 bg-slate-200 rounded" /></td>
                                    <td className="px-6 py-4"><div className="h-4 w-28 bg-slate-200 rounded" /></td>
                                    <td className="px-6 py-4"><div className="h-4 w-20 bg-slate-200 rounded" /></td>
                                    <td className="px-6 py-4"><div className="h-4 w-20 bg-slate-200 rounded" /></td>
                                </tr>
                            ))
                        ) : (
                            employees.map((employee, index) => (
                                <tr
                                    key={employee._id}
                                    className="hover:bg-blue-50/50 transition-colors duration-150"
                                >
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-slate-400">{startIndex + index + 1}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-blue-500/25 bg-slate-100">
                                                {employee.image ? (
                                                    <img src={employee.image} alt={employee.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
                                                        {employee.name.charAt(0)}
                                                    </div>
                                                )}
                                            </div>
                                            <span className="text-sm font-semibold text-slate-800">{employee.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-slate-600">{employee.email}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-slate-600">{employee.phone}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-700">
                                            {employee.department}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button onClick={() => handleEdit(employee._id)} disabled={isLoading} className={`p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors duration-150 cursor-pointer ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`} title="Edit">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button onClick={async () => {  await handleDelete(employee._id); }} disabled={isLoading} className={`p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-150 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`} title="Delete">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                            
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-slate-50">
                <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">
                        Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
                    </p>
                    <div className="flex gap-2">
                        <button onClick={handlePrev} disabled={currentPage <= 1} className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150">
                            Previous
                        </button>
                        <button onClick={handleNext} disabled={currentPage >= totalPages} className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150">
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeTable;