import React, {useEffect, useState} from "react";
import "./Form.css";
function Form(props) {
  const [name, setName] = useState("");
  const [mark, setMark] = useState("");
  const [color, setColor] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [releaseDate, setReleaseDate] = useState("");

  const CadastrarProduct = () => {
    let id = undefined;
    if (props.editingProduct) {
      id = props.editingProduct._id;
    }
    props.createProduct(name, mark, color, description, price, releaseDate, id);
    props.fecharOModal();
  };
  useEffect(() => {
    if (props.editingProduct) {
      setName(props.editingProduct.name || "");
      setMark(props.editingProduct.mark || "");
      setColor(props.editingProduct.color || "");
      setDescription(props.editingProduct.description || "");
      setPrice(props.editingProduct.price || "");
      setReleaseDate(
        props.editingProduct.releaseDate
          ? props.editingProduct.releaseDate.slice(0, 10)
          : ""
      );
    }
  }, []);
  return (
    <form onSubmit={CadastrarProduct} className={"form"}>
      <h1>{props.editingProduct ? "Editar" : "Adicionar"} Produto</h1>
      <label htmlFor="name">Nome</label>
      <input
        type="text"
        placeholder="Nome do produto"
        name="name"
        id="name"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />
      <label htmlFor="mark">Marca</label>
      <input
        type="text"
        placeholder="Marca do produto"
        name="mark"
        id="mark"
        onChange={(e) => setMark(e.target.value)}
        value={mark}
      />
      <label htmlFor="color">Cor</label>
      <input
        type="text"
        placeholder="Cor do produto"
        name="color"
        id="color"
        onChange={(e) => setColor(e.target.value)}
        value={color}
      />
      <label htmlFor="description">Descrição</label>
      <input
        value={description}
        type="text"
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição do produto"
        name="description"
        id="description"
      />
      <label htmlFor="price">Preço</label>
      <input
        value={price}
        type="number"
        min="0"
        step="0.01"
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Preço do produto"
        name="price"
        id="price"
      />
      <label htmlFor="releaseDate">Data de lançamento</label>
      <input
        value={releaseDate}
        type="date"
        onChange={(e) => setReleaseDate(e.target.value)}
        name="releaseDate"
        id="releaseDate"
      />
      <button>{props.editingProduct ? "Editar" : "Criar"} produto.</button>
    </form>
  );
}

export default Form;