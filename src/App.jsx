import React, { Component } from "react";
import "./App.css";
import { allProducts, phones, shoes, watches, clothes } from "./prodList";
import ProdCard from "./Component/ProdCard";
import { FaShopify } from "react-icons/fa";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      showProducts: true,
      showPhone: false,
      showWatch: false,
      showShoes: false,
      showClothe: false,
    };
  }
  render() {
    return (
      <>
        <h1 className="store-title text-center my-3">
          <FaShopify className="me-2" />
          E-Commerce Store
        </h1>
        <div className="container">
          <div className="btn-groups text-center">
            <button
              className="btn btn-primary"
              onClick={() => {
                this.setState({
                  showProducts: true,
                  showPhone: false,
                  showWatch: false,
                  showShoes: false,
                  showClothe: false,
                });
              }}
            >
              All Products
            </button>
            <button
              className="btn btn-warning"
              onClick={() => {
                this.setState({
                  showProducts: false,
                  showPhone: true,
                  showWatch: false,
                  showShoes: false,
                  showClothe: false,
                });
              }}
            >
              Phones
            </button>
            <button
              className="btn btn-success"
              onClick={() => {
                this.setState({
                  showProducts: false,
                  showPhone: false,
                  showWatch: false,
                  showShoes: true,
                  showClothe: false,
                });
              }}
            >
              Shoes
            </button>
            <button
              className="btn btn-info"
              onClick={() => {
                this.setState({
                  showProducts: false,
                  showPhone: false,
                  showWatch: true,
                  showShoes: false,
                  showClothe: false,
                });
              }}
            >
              Watches
            </button>
            <button
              className="btn btn-dark"
              onClick={() => {
                this.setState({
                  showProducts: false,
                  showPhone: false,
                  showWatch: false,
                  showShoes: false,
                  showClothe: true,
                });
              }}
            >
              clothes
            </button>
          </div>
          <div className="row">
            {this.state.showProducts === true ? (
              allProducts.map((val) => {
                return (
                  <>
                    <ProdCard
                      pCategory={val.category}
                      pName={val.name}
                      imgPath={val.image}
                      pPrice={val.price}
                    />
                  </>
                );
              })
            ) : this.state.showPhone === true ? (
              phones.map((val) => {
                return (
                  <>
                    <ProdCard
                      pCategory={val.category}
                      pName={val.name}
                      pPrice={val.price}
                      imgPath={val.image}
                    />
                  </>
                );
              })
            ) : this.state.showWatch === true ? (
              watches.map((val) => {
                return (
                  <>
                    <ProdCard
                      pCategory={val.category}
                      pName={val.name}
                      pPrice={val.price}
                      imgPath={val.image}
                    />
                  </>
                );
              })
            ) : this.state.showShoes === true ? (
              shoes.map((val) => {
                return (
                  <>
                    <ProdCard
                      pCategory={val.category}
                      pName={val.name}
                      pPrice={val.price}
                      imgPath={val.image}
                    />
                  </>
                );
              })
            ) : this.state.showClothe === true ? (
              clothes.map((val) => {
                return (
                  <>
                    <ProdCard
                      pCategory={val.category}
                      pName={val.name}
                      pPrice={val.price}
                      imgPath={val.image}
                    />
                  </>
                );
              })
            ) : (
              <p>No Products found</p>
            )}
          </div>
        </div>
      </>
    );
  }
}
