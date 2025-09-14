import React from "react";
import Chart from "../components/Chart/Chart";
import Table from "../components/Table/Table";
import "./Hero.css";
const MainDash = () => {
  return (
    <div className="MainDash">
      <h1>Dashboard</h1>
      <Chart />
      <Table />
    </div>
  );
};

export default MainDash;