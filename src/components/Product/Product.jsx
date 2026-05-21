import React from "react";
import { FormatarData } from "../../fn-helpers/FormatDate";
import "./Product.css";
import { AiTwotoneEdit, AiFillDelete } from "react-icons/ai";

function Product(props) {
  return (
    <div className="product-card">
      {props.imageUrl && (
        <img src={props.imageUrl} alt={props.name} style={{ width: "100%", maxHeight: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "8px" }} />
      )}
      <h1>{props.name}</h1>
      <p><strong>Marca:</strong> {props.mark}</p>

      <p><strong>Cor:</strong> {props.color}</p>
      <p><strong>Descrição:</strong> {props.description}</p>
      <p><strong>Preço:</strong> R$ {Number(props.price).toFixed(2)}</p>
      <p><strong>Lançamento:</strong> {FormatarData(props.releaseDate)}</p>
      <div id="icons">
        <AiTwotoneEdit
          color="black"
          width={32}
          onClick={() => props.setEditMode(props)}
        />
        <AiFillDelete
          color="red"
          width={32}
          onClick={() => props.deleteProduct(props._id)}
        />
      </div>
    </div>
  );
}

export default Product;