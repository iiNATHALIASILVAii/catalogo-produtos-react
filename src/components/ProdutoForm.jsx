function ProdutoForm({ novoProduto, aoAlterarCampo, aoCadastrarProduto }) {
  return (
    <form className="produto-form" onSubmit={aoCadastrarProduto}>
      <div className="form-cabecalho">
        <span>novo item</span>
        <h2>Cadastrar produto</h2>
        <p>
          Preencha as informações abaixo para adicionar um novo produto ao catálogo.
        </p>
      </div>

      {/* Campo controlado:
          o value vem do state e o onChange atualiza esse state. */}
      <div className="form-grupo">
        <label htmlFor="nome">Nome do produto</label>
        <input
          type="text"
          id="nome"
          name="nome"
          value={novoProduto.nome}
          onChange={aoAlterarCampo}
          placeholder="Ex: Camiseta básica"
          required
        />
      </div>

      <div className="form-grupo">
        <label htmlFor="preco">Preço</label>
        <input
          type="number"
          id="preco"
          name="preco"
          value={novoProduto.preco}
          onChange={aoAlterarCampo}
          placeholder="Ex: 79.90"
          min="0"
          step="0.01"
          required
        />
      </div>

      <div className="form-grupo">
        <label htmlFor="imagem">URL da imagem</label>
        <input
          type="url"
          id="imagem"
          name="imagem"
          value={novoProduto.imagem}
          onChange={aoAlterarCampo}
          placeholder="Cole aqui o link da imagem"
        />
        <small>Campo opcional. Se ficar vazio, usamos uma imagem padrão.</small>
      </div>

      <div className="form-grupo">
        <label htmlFor="descricao">Descrição</label>
        <textarea
          id="descricao"
          name="descricao"
          value={novoProduto.descricao}
          onChange={aoAlterarCampo}
          placeholder="Descreva o produto"
          rows="4"
          required
        ></textarea>
      </div>

      <button type="submit">Adicionar ao catálogo</button>
    </form>
  )
}

export default ProdutoForm