import React, { useState } from "react";
import accordianData from "./accordianData";
import "./accordian.css";

const Accordian = () => {
  const [selected, setSelected] = useState(null);

  const handleSelection = (dataId) => {
    setSelected(dataId === selected ? null : dataId);
  };

 return (
  <>
    <div className="wrapper">
      {accordianData && accordianData.length > 0 ? (
        accordianData.map((data) => (
          <div
            key={data.id}
            className={`accordion ${selected === data.id ? "active" : ""}`}
            onClick={() => handleSelection(data.id)}
          >
            <div className="accordion-header">
              <h2>{data.question}</h2>
              <span className="accordion-icon">
                {selected === data.id ? "−" : "+"}
              </span>
            </div>
            <div className="accordion-content">
              <p>{data.answer}</p>
            </div>
          </div>
        ))
      ) : (
        <p className="no-data">No data found</p>
      )}
    </div>
  </>
);
};

export default Accordian;
