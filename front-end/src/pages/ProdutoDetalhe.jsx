// src/pages/ProdutoDetalhe.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { produtosDetalhes } from '../data/produtosData';
import '../css/pages/produtoDetalhe.css';

const TAMANHOS_NORMAIS = ['PP', 'P', 'M', 'G', 'GG'];
const TAMANHOS_ESPECIAIS = ['G1', 'G2', 'G3', 'G4'];

// Componente principal que lê a URL e passa a "key" para resetar o formulário ao trocar de produto
export default function ProdutoDetalhe() {
    const { slug } = useParams();
    const produto = produtosDetalhes.find((p) => p.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!produto) {
        return (
            <main className="detalhe-main" style={{ textAlign: 'center', padding: '80px 20px' }}>
                <h2>Produto não encontrado</h2>
                <Link
                    to="/produtos"
                    className="btn-adicionar-carrinho"
                    style={{ display: 'inline-block', maxWidth: '250px', marginTop: '20px', textDecoration: 'none' }}
                >
                    Voltar para Produtos
                </Link>
            </main>
        );
    }

    // Ao passar key={produto.slug}, o React reinicia os estados automaticamente quando o produto muda
    return <ProdutoDetalheConteudo key={produto.slug} produto={produto} />;
}

function ProdutoDetalheConteudo({ produto }) {
    // Estados interativos já iniciados com os valores do produto atual (sem precisar de useEffect!)
    const [imgPrincipal, setImgPrincipal] = useState(produto.imagens[0]);
    const [corSelecionada, setCorSelecionada] = useState(0);
    const [modeloSelecionado, setModeloSelecionado] = useState(0);
    const [materialSelecionado, setMaterialSelecionado] = useState(0);

    // Quantidade para Modelo 1 (Brindes)
    const [qtdBrinde, setQtdBrinde] = useState(produto.qtdInicial || 1);

    // Quantidades por tamanho para Modelo 2 (Camisas)
    const [qtdCamisas, setQtdCamisas] = useState({
        PP: 0, P: 0, M: 0, G: 0, GG: 0,
        G1: 0, G2: 0, G3: 0, G4: 0
    });

    // Função para alterar quantidade de cada tamanho de camisa
    const alterarQtdCamisa = (tamanho, delta) => {
        setQtdCamisas((prev) => ({
            ...prev,
            [tamanho]: Math.max(0, prev[tamanho] + delta)
        }));
    };

    // Cálculo de quantidade total e preço unitário atual (Varejo vs Atacado)
    const totalUnidadesCamisa = Object.values(qtdCamisas).reduce((acc, val) => acc + val, 0);
    const totalUnidades = produto.tipo === 'camisa' ? totalUnidadesCamisa : qtdBrinde;
    const precoAtual = totalUnidades >= produto.qtdAtacado ? produto.precoAtacado : produto.precoVarejo;

    // Função do botão Adicionar ao Carrinho / Orçamento
    const lidarComAdicionarCarrinho = () => {
        if (produto.tipo === 'camisa' && totalUnidadesCamisa === 0) {
            alert('Por favor, selecione a quantidade de pelo menos um tamanho.');
            return;
        }

        const corNome = produto.cores[corSelecionada]?.nome || 'Padrão';
        const matNome = produto.materiais[materialSelecionado]?.nome || '';

        let resumoPedido = `Olá! Gostaria de fazer um pedido:\n*Produto:* ${produto.nome}\n*Cor:* ${corNome}\n*Material:* ${matNome}\n`;

        if (produto.tipo === 'camisa') {
            // Sem usar a variável "_" para não dar aviso no ESLint do VS Code
            const tamanhosEscolhidos = Object.entries(qtdCamisas)
                .filter((item) => item[1] > 0)
                .map(([tam, qtd]) => `${tam}: ${qtd}un`)
                .join(', ');
            resumoPedido += `*Modelo:* ${produto.modelos[modeloSelecionado]}\n*Tamanhos:* ${tamanhosEscolhidos}\n*Total:* ${totalUnidadesCamisa} unidades`;
        } else {
            resumoPedido += `*Tamanho:* ${produto.tamanhoUnico}\n*Quantidade:* ${qtdBrinde} unidades`;
        }

        const urlWhats = `https://wa.me/5561993401162?text=${encodeURIComponent(resumoPedido)}`;
        window.open(urlWhats, '_blank');
    };

    return (
        <main className="detalhe-main">
            <h1 className="detalhe-title">{produto.nome}</h1>

            <div className="detalhe-container">
                {/* ================= COLUNA ESQUERDA ================= */}
                <div className="detalhe-left">
                    <div className="detalhe-images">
                        <div className="detalhe-main-image">
                            <img
                                src={imgPrincipal}
                                alt={produto.nome}
                                className="img-fluid"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/450x450?text=' + encodeURIComponent(produto.nome);
                                }}
                            />
                        </div>
                        <div className="detalhe-thumbnails">
                            {produto.imagens.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`Miniatura ${index + 1}`}
                                    className={imgPrincipal === img ? 'thumb-ativa' : ''}
                                    onClick={() => setImgPrincipal(img)}
                                    onError={(e) => {
                                        e.target.src = `https://via.placeholder.com/130x130?text=Foto+${index + 1}`;
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="detalhe-sobre">
                        <h2>Sobre a peça</h2>
                        <p>{produto.sobre}</p>
                        <p className="sobre-info"><strong>Quantidade Mínima:</strong> {produto.qtdMinimaTexto}</p>
                        <p className="sobre-info"><strong>Técnica de confecção:</strong> {produto.tecnica}</p>

                        <details className="detalhe-accordion">
                            <summary>
                                Área de impressão
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="#010B40">
                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                </svg>
                            </summary>
                            <div className="accordion-content">
                                <p>{produto.areaImpressao}</p>
                            </div>
                        </details>
                    </div>
                </div>

                {/* ================= COLUNA DIREITA ================= */}
                <div className="detalhe-right">
                    <p className="detalhe-subtitle">{produto.subtitulo}</p>

                    {/* EXCLUSIVO MODELO 2 (CAMISAS): Seletor de Modelo (Regular / Babylook) */}
                    {produto.tipo === 'camisa' && (
                        <div className="detalhe-opcao">
                            <h3>Modelo</h3>
                            <div className="modelo-selector">
                                {produto.modelos.map((mod, idx) => (
                                    <div
                                        key={mod}
                                        className={`modelo-box ${modeloSelecionado === idx ? 'ativo' : ''}`}
                                        onClick={() => setModeloSelecionado(idx)}
                                    >
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M7 3l-4 4v3h2v11h14V10h2V7L17 3H7z" />
                                        </svg>
                                        <span>
                                            {mod.split(' ')[0]}<br />{mod.split(' ')[1]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SELETOR DE COR */}
                    <div className="detalhe-opcao">
                        <h3>Cor: <span className="cor-nome-label">{produto.cores[corSelecionada]?.nome}</span></h3>
                        <div className={produto.tipo === 'camisa' ? 'cor-grid' : 'cor-selector'}>
                            {produto.cores.map((cor, idx) => (
                                <span
                                    key={cor.nome}
                                    title={cor.nome}
                                    className={`cor-circle ${cor.borda ? 'branco' : ''} ${corSelecionada === idx ? 'ativo' : ''}`}
                                    style={{ backgroundColor: cor.hex }}
                                    onClick={() => setCorSelecionada(idx)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* TAMANHO E QUANTIDADE */}
                    <div className="detalhe-opcao">
                        <div className="detalhe-opcao-header">
                            <h3>Tamanho e Quantidade</h3>
                            <div className="tabela-medidas">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="#010B40">
                                    <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12zm-3-10h2v4h-2zm-4 0h2v4h-2zm-4 0h2v4h-2zm-4 0h2v4H6z" />
                                </svg>
                                <span>Tabela de Medidas</span>
                            </div>
                        </div>

                        {produto.tipo === 'brinde' ? (
                            /* ---- MODO BRINDE (1 Tamanho) ---- */
                            <div className="tamanho-quant-container brinde-quant">
                                <span className="tamanho-label">{produto.tamanhoUnico}</span>
                                <div className="quantidade-selector">
                                    <button
                                        type="button"
                                        className="qtd-btn"
                                        onClick={() => setQtdBrinde(Math.max(1, qtdBrinde - 1))}
                                    >
                                        -
                                    </button>
                                    <span className="qtd-num">{qtdBrinde}</span>
                                    <button
                                        type="button"
                                        className="qtd-btn"
                                        onClick={() => setQtdBrinde(qtdBrinde + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* ---- MODO CAMISA (Grade PP a G4) ---- */
                            <>
                                <div className="tamanhos-grid">
                                    {TAMANHOS_NORMAIS.map((tam) => (
                                        <div className="tamanho-quant-container" key={tam}>
                                            <span className="tamanho-label">{tam}</span>
                                            <div className="quantidade-selector">
                                                <button type="button" className="qtd-btn" onClick={() => alterarQtdCamisa(tam, -1)}>-</button>
                                                <span className="qtd-num">{qtdCamisas[tam]}</span>
                                                <button type="button" className="qtd-btn" onClick={() => alterarQtdCamisa(tam, 1)}>+</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <h4 className="tamanhos-especiais-label">
                                    Tamanhos Especiais (+ R$ {produto.acrescimoEspecial.toFixed(2).replace('.', ',')})
                                </h4>
                                <div className="tamanhos-grid">
                                    {TAMANHOS_ESPECIAIS.map((tam) => (
                                        <div className="tamanho-quant-container" key={tam}>
                                            <span className="tamanho-label">{tam}</span>
                                            <div className="quantidade-selector">
                                                <button type="button" className="qtd-btn" onClick={() => alterarQtdCamisa(tam, -1)}>-</button>
                                                <span className="qtd-num">{qtdCamisas[tam]}</span>
                                                <button type="button" className="qtd-btn" onClick={() => alterarQtdCamisa(tam, 1)}>+</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* SELETOR DE MATERIAL */}
                    <div className="detalhe-opcao">
                        <h3>Material</h3>
                        <div className="materiais-lista">
                            {produto.materiais.map((mat, idx) => {
                                const estaAtivo = materialSelecionado === idx;
                                return (
                                    <div
                                        key={mat.nome}
                                        className={`material-box ${estaAtivo ? 'material-ativo' : ''}`}
                                        onClick={() => setMaterialSelecionado(idx)}
                                    >
                                        <div className="material-info-text">
                                            <span className="material-name">{mat.nome}</span>
                                            {mat.desc && <span className="material-desc">{mat.desc}</span>}
                                        </div>
                                        {estaAtivo && <span className="material-tag">Selecionado</span>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <hr className="detalhe-divider" />

                    {/* SEÇÃO DE PREÇO */}
                    <div className="detalhe-preco-secao">
                        <div className="preco-principal">
                            R$ {precoAtual.toFixed(2).replace('.', ',')}
                        </div>
                        <div className="preco-unidade">
                            Valor por unidade {totalUnidades >= produto.qtdAtacado && '(Preço de Atacado aplicado!)'}
                        </div>
                        <div className="preco-atacado">
                            R$ {produto.precoAtacado.toFixed(2).replace('.', ',')}/cada a partir de {produto.qtdAtacado} unidades
                        </div>
                    </div>

                    <button
                        type="button"
                        className="btn-adicionar-carrinho"
                        onClick={lidarComAdicionarCarrinho}
                    >
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        </main>
    );
}