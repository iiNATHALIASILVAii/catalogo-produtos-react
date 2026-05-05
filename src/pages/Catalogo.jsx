import { useEffect, useState } from 'react'
import ProdutoCard from '../components/ProdutoCard'
import ProdutoForm from '../components/ProdutoForm'

function Catalogo() {
  /* 
    Estado responsável por armazenar a lista de produtos.
    Começa como array vazio e depois recebe os produtos mockados ou salvos.
  */
  const [produtos, setProdutos] = useState([])

  /*
    Estado usado para controlar a mensagem de carregamento.
    Enquanto for true, a tela mostra "Carregando produtos...".
  */
  const [carregando, setCarregando] = useState(true)

  /*
    Estado responsável por armazenar os valores digitados no formulário.
    Como os inputs usam value e onChange, esse é um formulário controlado.
  */
  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    imagem: '',
    descricao: '',
  })

  /*
    Estado responsável pela barra de pesquisa.
    Conforme o usuário digita, filtramos os produtos exibidos na tela.
  */
  const [busca, setBusca] = useState('')

  /*
    useEffect executado uma única vez quando a página carrega.

    Objetivo:
    - Simular uma chamada de API usando setTimeout;
    - Verificar se já existem produtos salvos no localStorage;
    - Se existirem, carrega os produtos salvos;
    - Se não existirem, carrega uma lista inicial fictícia.
  */
  useEffect(() => {
    const produtosMockados = [
      {
        id: 1,
        nome: 'Camiseta de Algodão',
        preco: 89.9,
        imagem:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
        descricao: 'Camiseta básica, confortável e ideal para o dia a dia.',
      },
      {
        id: 2,
        nome: 'Tênis Casual',
        preco: 199.9,
        imagem:
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
        descricao: 'Tênis versátil para compor looks casuais com conforto.',
      },
      {
        id: 3,
        nome: 'Mochila Urbana',
        preco: 149.9,
        imagem:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
        descricao: 'Mochila prática para estudos, trabalho e rotina.',
      },
    ]

    const timer = setTimeout(() => {
      const produtosSalvos = localStorage.getItem('produtos')

      if (produtosSalvos) {
        setProdutos(JSON.parse(produtosSalvos))
      } else {
        setProdutos(produtosMockados)
      }

      setCarregando(false)
    }, 1200)

    /*
      Função de limpeza.
      Caso o componente seja desmontado antes do setTimeout terminar,
      limpamos o timer para evitar comportamento desnecessário.
    */
    return () => clearTimeout(timer)
  }, [])

  /*
    useEffect executado sempre que a lista de produtos mudar.

    Objetivo:
    - Salvar os produtos no localStorage;
    - Permitir que os produtos cadastrados continuem na tela
      mesmo após recarregar o navegador.

    A verificação !carregando evita salvar um array vazio antes do carregamento inicial.
  */
  useEffect(() => {
    if (!carregando) {
      localStorage.setItem('produtos', JSON.stringify(produtos))
    }
  }, [produtos, carregando])

  /*
    Função chamada sempre que o usuário digita em algum campo do formulário.

    Como todos os inputs possuem o atributo name,
    usamos esse name para descobrir qual campo atualizar.
  */
  function alterarCampo(evento) {
    const { name, value } = evento.target

    setNovoProduto({
      ...novoProduto,
      [name]: value,
    })
  }

  /*
    Função chamada quando o formulário é enviado.

    Objetivo:
    - Impedir o recarregamento da página;
    - Criar um novo objeto de produto;
    - Adicionar esse produto na lista;
    - Limpar os campos do formulário.
  */
  function cadastrarProduto(evento) {
    evento.preventDefault()

    const produtoParaAdicionar = {
      id: Date.now(),
      nome: novoProduto.nome,
      preco: Number(novoProduto.preco),
      imagem:
        novoProduto.imagem ||
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      descricao: novoProduto.descricao,
    }

    setProdutos([...produtos, produtoParaAdicionar])

    setNovoProduto({
      nome: '',
      preco: '',
      imagem: '',
      descricao: '',
    })
  }

  /*
    Aqui filtramos os produtos com base na busca.
    A busca funciona tanto pelo nome quanto pela descrição.
  */
  const produtosFiltrados = produtos.filter((produto) => {
    const textoBusca = busca.toLowerCase()

    return (
      produto.nome.toLowerCase().includes(textoBusca) ||
      produto.descricao.toLowerCase().includes(textoBusca)
    )
  })

  return (
    <main className="pagina-catalogo">
      <section className="hero">
        <div>
          <p className="tag">Catálogo</p>
          <h1>Produtos para o seu dia a dia</h1>
        </div>
      </section>

      <section className="conteudo">
        <ProdutoForm
          novoProduto={novoProduto}
          aoAlterarCampo={alterarCampo}
          aoCadastrarProduto={cadastrarProduto}
        />

        <section className="lista-produtos">
          <div className="lista-cabecalho">
            <div>
              <span className="subtitulo">catálogo</span>
              <h2>Produtos cadastrados</h2>
            </div>

            <span className="contador">
              {produtosFiltrados.length} produto(s)
            </span>
          </div>

          <div className="barra-busca">
            <input
              type="text"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
              placeholder="Buscar por nome ou descrição..."
            />

            {busca && (
              <button type="button" onClick={() => setBusca('')}>
                Limpar
              </button>
            )}
          </div>

          {carregando ? (
            <p className="mensagem-carregando">Carregando produtos...</p>
          ) : produtosFiltrados.length > 0 ? (
            <div className="produtos-grid">
              {produtosFiltrados.map((produto) => (
                <ProdutoCard
                  key={produto.id}
                  nome={produto.nome}
                  preco={produto.preco}
                  imagem={produto.imagem}
                  descricao={produto.descricao}
                />
              ))}
            </div>
          ) : (
            <div className="mensagem-vazia">
              <h3>Nenhum produto encontrado</h3>
              <p>
                Não encontramos produtos com esse termo. Tente buscar por outro
                nome ou descrição.
              </p>
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default Catalogo