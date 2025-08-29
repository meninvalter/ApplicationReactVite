import { useEffect, useState } from "react";
import api from "./api";
import { toast } from "react-toastify";

export default function ProductList() {
  const [produtos, setProdutos] = useState([]);
  const [search, setSearch] = useState("");
  const [minQty, setMinQty] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [editProduto, setEditProduto] = useState({});
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await api.get("/produtos");
        setProdutos(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Erro ao carregar produtos.");
      }
    }
    fetchData();
  }, []);

  const load = async () => {
    try {
      const res = await api.get("/produtos");
      setProdutos(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao carregar produtos.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Deseja realmente excluir este produto?")) return;
    try {
      await api.delete(`/produtos/${id}`);
      toast.success("Produto excluído com sucesso!");
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao excluir produto.");
    }
  };

  const startEdit = (p) => {
    setEditId(p.id);
    setEditProduto({ ...p });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditProduto(prev => ({ ...prev, [name]: value }));
  };

  const saveInlineEdit = async () => {
    try {
      await api.put(`/produtos/${editId}`, {
        ...editProduto,
        quantidade: Number(editProduto.quantidade),
        preco: parseFloat(editProduto.preco),
      });
      setEditId(null);
      load();
      toast.success("Produto atualizado com sucesso!");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao atualizar produto.");
    }
  };

  const filteredProdutos = produtos
    .filter(p => p.nome.toLowerCase().includes(search.toLowerCase()))
    .filter(p => !minQty || p.quantidade >= minQty)
    .filter(p => !maxPrice || p.preco <= maxPrice);

  const totalPages = Math.ceil(filteredProdutos.length / pageSize);
  const paginatedProdutos = filteredProdutos.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="card">
      <h2>Produtos</h2>

      <input type="text" placeholder="Buscar por nome..." value={search} onChange={(e) => setSearch(e.target.value)} className="search" />
      <input type="number" placeholder="Quantidade mínima" value={minQty} onChange={(e) => setMinQty(e.target.value)} className="search" />
      <input type="number" placeholder="Preço máximo" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="search" />

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Quantidade</th>
            <th>Preço (R$)</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {paginatedProdutos.map((p) => (
            <tr key={p.id}>
              <td>
                {editId === p.id ? (
                  <input name="nome" value={editProduto.nome} onChange={handleEditChange} />
                ) : p.nome}
              </td>
              <td>
                {editId === p.id ? (
                  <input name="quantidade" type="number" value={editProduto.quantidade} onChange={handleEditChange} />
                ) : p.quantidade}
              </td>
              <td>
                {editId === p.id ? (
                  <input name="preco" type="number" step="0.01" value={editProduto.preco} onChange={handleEditChange} />
                ) : new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(p.preco)}
              </td>
              <td>
                {editId === p.id ? (
                  <>
                    <button onClick={saveInlineEdit} className="save">
                      <i className="fas fa-save"></i> Salvar
                    </button>
                    <button onClick={() => setEditId(null)} className="cancel">
                      <i className="fas fa-times"></i> Cancelar
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(p)} className="edit">
                      <i className="fas fa-edit"></i> Editar
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="delete">
                      <i className="fas fa-trash-alt"></i> Excluir
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "12px" }}>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="cancel">
          <i className="fas fa-arrow-left"></i> Anterior
        </button>
        <span style={{ margin: "0 8px" }}>{page} / {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="cancel">
          Próxima <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
}
