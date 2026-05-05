function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <article className="produto-card">
      {/* Imagem principal do produto.
          O alt recebe o nome do produto para melhorar acessibilidade. */}
      <img src={imagem} alt={nome} className="produto-imagem" />

      <div className="produto-conteudo">
        {/* Nome do produto recebido via props */}
        <h3>{nome}</h3>

        {/* Descrição do produto recebida via props */}
        <p className="produto-descricao">{descricao}</p>

        {/* Preço formatado com duas casas decimais */}
        <p className="produto-preco">R$ {Number(preco).toFixed(2)}</p>
      </div>
    </article>
  )
}

export default ProdutoCard