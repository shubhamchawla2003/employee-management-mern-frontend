import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Employees from "./components/Employees";
import AddEmployee from "./components/AddEmployee";
import EditEmployee from "./components/EditEmployee";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useContext } from 'react';
import { StoreContext } from './context/StoreContext';
import Loader from './components/Loader';

const App = () => {
  const { isLoading } = useContext(StoreContext);

  return (
    <>
      <ToastContainer />
      {isLoading && <Loader />}
      <Routes>
        <Route path="/" element={<Navigate to="/employees" />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/edit-employee/:id" element={<EditEmployee />} />
      </Routes>
    </>
  );
};

export default App;