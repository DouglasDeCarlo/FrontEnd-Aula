import React, { useEffect } from "react";
import "./Modal.css";
import { AiFillCloseCircle } from "react-icons/ai";
import Form from "../Form/Form";

function Modal(props) {
  const fechar = () => props.fecharOModal();

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") fechar();
    }

    window.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fundo" onClick={fechar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="closeModal" onClick={fechar}>
          <AiFillCloseCircle size={26} />
        </button>

        <Form
          fecharOModal={props.fecharOModal}
          createProduct={props.createProduct}
          {...props}
        />
      </div>
    </div>
  );
}

export default Modal;