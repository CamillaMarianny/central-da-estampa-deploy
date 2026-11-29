
"""Viewsets que disponibilizam os recursos do aplicativo pela API REST."""

from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAdminUser  # NOVO: define acesso público à criação e acesso administrativo às consultas.

from .models import (
    Categoria,
    Cliente,
    Item,
    ItemOrcamento,
    Portfolio,
    Produto,
    ProdutoImagem,
    SolicitacaoOrcamento,
)
from .serializers import (
    CategoriaSerializer,
    ClienteSerializer,
    ItemOrcamentoSerializer,
    ItemSerializer,
    PortfolioSerializer,
    ProdutoImagemSerializer,
    ProdutoSerializer,
    SolicitacaoOrcamentoSerializer,
)

# Cada viewset oferece operações de consulta, criação, edição e remoção do recurso.
class ItemViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para itens simples."""

    queryset = Item.objects.all()
    serializer_class = ItemSerializer


class CategoriaViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para categorias."""

    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class ProdutoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para produtos."""

    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer


class ProdutoImagemViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para imagens de produtos."""

    queryset = ProdutoImagem.objects.all()
    serializer_class = ProdutoImagemSerializer


class ClienteViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para clientes."""

    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer

    # NOVO: os dados pessoais dos clientes não podem ser consultados publicamente.
    # IsAdminUser exige usuário autenticado com is_staff=True.
    permission_classes = [IsAdminUser]


class SolicitacaoOrcamentoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para solicitações de orçamento."""

    # ALTERAÇÃO: carrega o cliente e os itens relacionados para evitar consultas repetidas.
    queryset = (
        SolicitacaoOrcamento.objects
        .select_related("cliente")
        .prefetch_related("itens", "itens__produto")
        .all()
    )
    serializer_class = SolicitacaoOrcamentoSerializer

    # NOVO: separa a permissão de criação das permissões de consulta e administração.
    def get_permissions(self):
        """
        Permite que visitantes enviem solicitações de orçamento.
        As demais operações ficam restritas à equipe administrativa.
        """

        # A criação do orçamento é pública, pois o cliente não precisa fazer login.
        if self.action == "create":
            permission_classes = [AllowAny]

        # Consultar, visualizar, editar ou excluir solicitações exige usuário administrador.
        else:
            permission_classes = [IsAdminUser]

        return [permission() for permission in permission_classes]

class ItemOrcamentoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para itens de orçamento."""

    # Carrega os relacionamentos necessários para a consulta administrativa.
    queryset = (
        ItemOrcamento.objects
        .select_related("solicitacao", "produto")
        .all()
    )
    serializer_class = ItemOrcamentoSerializer

    # Impede que os itens de orçamento sejam consultados publicamente.
    permission_classes = [IsAdminUser]

class PortfolioViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para trabalhos do portfólio."""

    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer
