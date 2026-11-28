"""Viewsets que disponibilizam os recursos do aplicativo pela API REST."""

from rest_framework import viewsets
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

class SolicitacaoOrcamentoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para solicitações de orçamento."""

    queryset = SolicitacaoOrcamento.objects.all()
    serializer_class = SolicitacaoOrcamentoSerializer

class ItemOrcamentoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para itens de orçamento."""

    queryset = ItemOrcamento.objects.all()
    serializer_class = ItemOrcamentoSerializer

class PortfolioViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações da API para trabalhos do portfólio."""

    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer
