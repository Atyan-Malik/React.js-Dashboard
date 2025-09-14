import React from "react";
import Review from "../../components/right side/Review";
import Update from "../../components/right side/Update";
import "./Right.css";

const Right = () => {
  return (
    <div className="RightSide">
      <div>
        <h3>Updates</h3>
        <Update />
      </div>
      <div>
        <h3>Customer Review</h3>
        <Review />
      </div>
    </div>
  );
};

export default Right;