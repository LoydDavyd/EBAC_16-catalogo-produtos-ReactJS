export default function ProdutoCard({ nome, preco, descricao, imagem }) {
  return (
    <div className="border rounded-lg shadow-md p-4 w-64">
      <img
        src={imagem}
        alt={nome}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-bold mt-2">{nome}</h2>
      <p className="text-gray-700">{descricao}</p>
      <p className="text-green-600 font-semibold mt-2">{preco} MZN</p>
    </div>
  );
}
