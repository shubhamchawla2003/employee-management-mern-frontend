import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    //const url = "http://localhost:8000";
    const url = import.meta.env.VITE_API_URL;
    const [employees, setEmployees] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [search, setSearch] = useState('');
    const [limit, setLimit] = useState(5);

    // global loading counter (works across concurrent requests)
    const [loadingCount, setLoadingCount] = useState(0);
    const startLoading = () => setLoadingCount((c) => c + 1);
    const stopLoading = () => setLoadingCount((c) => Math.max(0, c - 1));
    const isLoading = loadingCount > 0;

    //fetch employees (supports page, limit, search)
    const getEmployees = async ({ page = currentPage, limit: l = limit, search: q = search } = {}) => {
        startLoading();
        try {
            const response = await axios.get(`${url}/api/employees`, { params: { page, limit: l, search: q } });
            setEmployees(response.data.data.employees);
            setCurrentPage(response.data.data.currentPage);
            setTotalPages(response.data.data.totalPages);
            setTotalEmployees(response.data.data.totalEmployees);
            setLimit(l);
            return response.data.data;
        } catch (error) {
            console.log(error);
            throw error;
        } finally {
            stopLoading();
        }
    }

    //fetch single employee
    const getEmployee = async (id) => {
        startLoading();
        try {
            const response = await axios.get(`${url}/api/employees/${id}`);
            return response.data.data.employee;
        } catch (error) {
            console.log(error);
            throw error;
        } finally {
            stopLoading();
        }
    }

    //add employee (supports FormData for image upload)
    const addEmployee = async (employeeData) => {
        startLoading();
        try {
            // If employeeData is FormData (file upload), allow axios to set correct headers
            const config = {};
            const response = await axios.post(`${url}/api/employees/create`, employeeData, config);
            if (response.data.success) {
                toast.success(response.data.message);
                await getEmployees({ page: 1 });
                return true;
            } else {
                toast.error(response.data.message);
                return false;
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to add employee");
            return false;
        } finally {
            stopLoading();
        }
    }

    //delete employee
    const deleteEmployee = async (id) => {
        startLoading();
        try {
            const response = await axios.delete(`${url}/api/employees/delete/${id}`);
            if (response.data.success) {
                toast.success(response.data.message);
                await getEmployees({ page: currentPage });
                return true;
            } else {
                toast.error(response.data.message);
                return false;
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to delete employee");
            return false;
        } finally {
            stopLoading();
        }
    }

    //update employee (supports FormData for optional image upload)
    const updateEmployee = async (id, employeeData) => {
        startLoading();
        try {
            const response = await axios.put(`${url}/api/employees/update/${id}`, employeeData);
            if (response.data.success) {
                toast.success(response.data.message);
                await getEmployees({ page: currentPage });
                return true;
            } else {
                toast.error(response.data.message);
                return false;
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to update employee");
            return false;
        } finally {
            stopLoading();
        }
    }

    useEffect(() => {
        getEmployees();
    }, []);

    const contextValue = {
        url,
        employees,
        setEmployees,
        getEmployees,
        addEmployee,
        deleteEmployee,
        updateEmployee,
        getEmployee,
        currentPage,
        setCurrentPage,
        totalPages,
        totalEmployees,
        search,
        setSearch,
        limit,
        setLimit,
        // loading
        isLoading,
        startLoading,
        stopLoading
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;