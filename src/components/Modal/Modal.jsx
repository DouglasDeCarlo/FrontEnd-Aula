import React from "react";
import "./Modal.css";
import { AiFillCloseCircle } from "react-icons/ai";
import Form from "../Form/Form";

function Modal(props) {
  // Fechar modal com tecla ESC
  React.useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        props.fecharOModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [props]);

  // Fechar modal clicando fora
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('fundo')) {
      props.fecharOModal();
    }
  };

  return (
    <div className="fundo" onClick={handleBackdropClick}>
      <button 
        className="closeModal" 
        onClick={() => props.fecharOModal()}
        aria-label="Fechar modal"
        title="Fechar (ESC)"
      >
        <AiFillCloseCircle size={36} />
      </button>
      
      <div className="modal-content">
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