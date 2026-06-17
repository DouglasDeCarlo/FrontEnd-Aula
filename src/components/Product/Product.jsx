import React from "react";
import { FormatarData } from "../../fn-helpers/FormatDate";
import "./Product.css";
import { AiTwotoneEdit, AiFillDelete } from "react-icons/ai";

function Product(props) {
  return (
    <div className="product-card">
      {props.imageUrl && (
        <img
          className="product-image"
          src={props.imageUrl}
          alt={props.name}
        />
      )}

      <h1>{props.name}</h1>

      <p className="meta"><strong>Marca:</strong> {props.mark}</p>
      <p className="meta"><strong>Cor:</strong> {props.color}</p>
      <p className="description">{props.description}</p>

      <div className="price">
        R$ {Number(props.price).toFixed(2)}
      </div>

      <p className="date">
        Lançamento: {FormatarData(props.releaseDate)}
      </p>

      <div className="icons">
        <button
          className="icon-btn edit"
          onClick={() => props.setEditMode(props)}
        >
          <AiTwotoneEdit />
        </button>

        <button
          className="icon-btn delete"
          onClick={() => props.deleteProduct(props._id)}
        >
          <AiFillDelete />
        </button>
      </div>
    </div>
  );
}

export default Product;