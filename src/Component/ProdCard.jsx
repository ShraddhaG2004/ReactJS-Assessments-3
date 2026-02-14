import React from "react";
import { FaArrowRight } from "react-icons/fa";

const ProdCard = (props) => {
  return (
    <>
      <div className="col-3 my-3 ">
        <div className="card">
          <div className="card-body" style={{ height: "560px" }}>
            <img
              src={props.imgPath}
              alt=""
              className="card-img-top my-2"
              height="250px"
            />
            <p>
              <strong>Product Category: {props.pCategory}</strong>
            </p>
            <p>
              <strong>Product Name: {props.pName}</strong>
            </p>
            <p>
              <strong>Product Price: {props.pPrice}</strong>
            </p>
            <button className="btn btn-dark w-100 my-1 me-2 ">
              Add to card
              <FaArrowRight className="mx-0" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProdCard;
