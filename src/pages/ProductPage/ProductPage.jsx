import React, { useEffect } from "react";
import "./ProductPage.css";
import AddNewButton from "../../components/UI/AddNewButton/AddNewButton";
import Modal from "../../components/Modal/Modal";
import { useState } from "react";
import axios from "axios";
import Product from "../../components/Product/Product";


function ProductPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("todos");

  const pegarTodasAsProductsDaApi = () => {
    axios
      .get("http://localhost:4444/products/")
      .then((res) => {
        // console.log(res)
        // console.log(res.data)
        setProducts(res.data.products);
      })
      .catch((err) => console.log("erro ao pegar os dados da api", err));
  };

  const createProduct = async (name, mark, color, description, price, releaseDate, id, imageUrl, type) => {
    const token = localStorage.getItem("token")
    await axios
      .post("http://localhost:4444/products/create-product", {
        name,
        mark,
        color,
        description,
        price,
        imageUrl: imageUrl || undefined,
        type: type || undefined,
        releaseDate: releaseDate || undefined,
      }, { headers: { authorization: token } })
      .then((res) => {
        setProducts([...products, res.data.data]);
      })
      .catch((err) => console.log("erro ao pegar os dados da api", err));
  };

  const deleteProduct = async (id) => {
    const token = localStorage.getItem("token")
    await axios
      .delete(`http://localhost:4444/products/delete-product/${id}`, { headers: { authorization: token } })
      .then((res) => {
        console.log(res)
        // console.log(res.data)
        setProducts(products.filter((n) => n._id !== id));
        // pegarTodasAsProductsDaApi()
      })
      .catch((err) => console.log("erro ao pegar os dados da api", err));
  };

  const editProduct = (name, mark, color, description, price, releaseDate, id, imageUrl, type) => {
    const token = localStorage.getItem("token")
    axios
      .put(`http://localhost:4444/products/edit-product`, {
        name,
        mark,
        color,
        description,
        price,
        imageUrl: imageUrl || undefined,
        type: type || undefined,
        releaseDate: releaseDate || undefined,
        _id: id,
      }, { headers: { authorization: token } })
      .then((res) => {
        // console.log(res)
        // console.log(res.data)
        let newUpdatedProducts = products.map((n) => {
          if (n._id === id) {
            return res.data.updatedProduct;
          }
          return n;
        });
        setProducts(newUpdatedProducts);
      })
      .catch((err) => console.log("erro ao pegar os dados da api", err));
  };

  useEffect(() => {
    pegarTodasAsProductsDaApi();
    // editProduct(1,"batatadoce","editado")
  }, []);
  const mudarModal = () => {
    setShowModal((state) => !state);
  };

  // function fecharOModal(){
  //   setShowModal(false)
  // }
  // function abrirOModal(){
  //   setShowModal(true)
  // }
  const filteredProducts = filter === "todos" ? products: products.filter((p) => p.type === filter);

  return (
    <div className="product-page">
      <AddNewButton abrirOModal={mudarModal} />
      {showModal ? (
        <Modal createProduct={createProduct} fecharOModal={mudarModal} />
      ) : null}
      {editingProduct ? (
        <Modal
          createProduct={editProduct}
          editingProduct={editingProduct}
          fecharOModal={() => setEditingProduct(null)}
        />
      ) : null}
      <div className="product-filter">
        {["todos", "masculino", "feminino", "outros"].map((opt) => (
          <button
            key={opt}
            onClick={() => setFilter(opt)}
            className={filter === opt ? "filter-btn active" : "filter-btn"}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>
      <div className="Productslist">
        {filteredProducts.map((n) => (
          <Product
            {...n}
            deleteProduct={deleteProduct}
            editProduct={editProduct}
            setEditMode={(data) => setEditingProduct(data)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductPage;