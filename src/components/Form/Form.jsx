import React, { useEffect, useState } from "react";
import "./Form.css";

function Form(props) {
  const [name, setName] = useState("");
  const [mark, setMark] = useState("");
  const [color, setColor] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [type, setType] = useState("outros");

  useEffect(() => {
    if (!props.editingProduct) return;

    const p = props.editingProduct;

    setName(p.name || "");
    setMark(p.mark || "");
    setColor(p.color || "");
    setDescription(p.description || "");
    setPrice(p.price || "");
    setReleaseDate(p.releaseDate ? p.releaseDate.slice(0, 10) : "");
    setImageUrl(p.imageUrl || "");
    setType(p.type || "outros");
  }, [props.editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const id = props.editingProduct?._id;

    props.createProduct(
      name,
      mark,
      color,
      description,
      price,
      releaseDate,
      id,
      imageUrl,
      type
    );

    props.fecharOModal();
  };

  const isEditing = !!props.editingProduct;

  return (
    <form onSubmit={handleSubmit} className="form">
      <h1>{isEditing ? "Editar" : "Adicionar"} Produto</h1>

      <label>Nome</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome do produto" />

      <label>Marca</label>
      <input value={mark} onChange={(e) => setMark(e.target.value)} placeholder="Marca do produto" />

      <label>Cor</label>
      <input value={color} onChange={(e) => setColor(e.target.value)} placeholder="Cor do produto" />

      <label>Descrição</label>
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descrição" />

      <label>Preço</label>
      <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />

      <label>Data de lançamento</label>
      <input type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} />

      <label>Tipo</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="masculino">Masculino</option>
        <option value="feminino">Feminino</option>
        <option value="outros">Outros</option>
      </select>

      <label>Imagem (URL)</label>
      <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />

      {imageUrl && (
        <img
          src={imageUrl}
          alt="Preview"
          className="preview"
        />
      )}

      <button type="submit">
        {isEditing ? "Salvar mudanças" : "Criar produto"}
      </button>
    </form>
  );
}

export default Form;