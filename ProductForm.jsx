import { useEffect, useState } from "react";
import api from "./api";
import { toast } from "react-toastify";

export default function ProductForm({ produtoEdit, onSaved, onCancel }) {
  const initial = { nome: "", quantidade: 0, preco: 0 };
  const [produto, setProduto] = useState(initial);

  useEffect(() => {
    setProduto(produtoEdit || initial);
  }, [produtoEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduto(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (produto.nome.trim() === "") return toast.error("Nome obrigatório!");
    if (produto.quantidade < 0) return toast.error("Quantidade >= 0!");
    if (produto.preco < 0) return toast.error("Preço >= 0!");

    try {
      const payload = { ...produto, quantidade: Number(produto.quantidade), preco: parseFloat(produto.preco) };
      if (produto.id) await api.put(`/produtos/${produto.id}`, payload);
      else await api.post("/produtos", payload);

      toast.success(`Produto ${produto.id ? "atualizado" : "salvo"} com sucesso!`);
      onSaved && onSaved();
      setProduto(initial);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Erro ao salvar produto.";
      toast.error(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>{produto.id ? "Editar Produto" : "Novo Produto"}</h2>
      <input name="nome" placeholder="Nome" value={produto.nome} onChange={handleChange} required />
      <input name="quantidade" type="number" placeholder="Quantidade" value={produto.quantidade} onChange={handleChange} required />
      <input name="preco" type="number" step="0.01" placeholder="Preço" value={produto.preco} onChange={handleChange} required />
      <div>
        <button type="submit" className="save">
          <i className="fas fa-save"></i> {produto.id ? "Atualizar" : "Salvar"}
        </button>
        {produto.id && (
          <button type="button" onClick={onCancel} className="cancel">
            <i className="fas fa-times"></i> Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
