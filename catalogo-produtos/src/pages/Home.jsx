// src/pages/Home.jsx
import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Estado para formulário
  const [novoProduto, setNovoProduto] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: "src/assets/",
  });

  // Simulação de API
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Notebook",
          preco: 3500,
          descricao: "Notebook potente para trabalho e estudos.",
          imagem: "src/assets/caderno.jpeg",
        },
        {
          id: 2,
          nome: "Smartphone",
          preco: 2500,
          descricao: "Celular com ótima câmera e desempenho.",
          imagem: "src/assets/smartphone.jpg",
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  // Controle de formulário
  const handleChange = (e) => {
    setNovoProduto({
      ...novoProduto,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.descricao) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    setProdutos([
      ...produtos,
      { ...novoProduto, id: produtos.length + 1 },
    ]);

    setNovoProduto({ nome: "", preco: "", descricao: "", imagem: "src/assets/" });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Catálogo de Produtos</h1>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 grid gap-2 max-w-md border p-4 rounded"
      >
        <input
          type="text"
          name="nome"
          placeholder="Nome do produto"
          value={novoProduto.nome}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="preco"
          placeholder="Preço"
          value={novoProduto.preco}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <textarea
          name="descricao"
          placeholder="Descrição"
          value={novoProduto.descricao}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Adicionar Produto
        </button>
      </form>

      {/* Lista de Produtos */}
      {loading ? (
        <p className="text-gray-600">⏳ Carregando produtos...</p>
      ) : (
        <div className="flex flex-wrap gap-4">
          {produtos.map((produto) => (
            <ProdutoCard key={produto.id} {...produto} />
          ))}
        </div>
      )}
    </div>
  );
}
