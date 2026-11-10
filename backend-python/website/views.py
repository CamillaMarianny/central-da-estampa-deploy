from django.shortcuts import render
from rest_framework import viewsets
from .models import Categoria, Item
from .serializers import ItemSerializer
from .models import Categoria, Produto, ProdutoImagem, Cliente, SolicitacaoOrcamento, ItemOrcamento, Portfolio
from .serializers import (
    CategoriaSerializer, ProdutoSerializer, ProdutoImagemSerializer, 
    ClienteSerializer, SolicitacaoOrcamentoSerializer, ItemOrcamentoSerializer, PortfolioSerializer
)

class ItemViewSet(viewsets.ModelViewSet):
    queryset = Item.objects.all()
    serializer_class = ItemSerializer

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer

class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer

class ProdutoImagemViewSet(viewsets.ModelViewSet):
    queryset = ProdutoImagem.objects.all()
    serializer_class = ProdutoImagemSerializer

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer

class SolicitacaoOrcamentoViewSet(viewsets.ModelViewSet):
    queryset = SolicitacaoOrcamento.objects.all()
    serializer_class = SolicitacaoOrcamentoSerializer

class ItemOrcamentoViewSet(viewsets.ModelViewSet):
    queryset = ItemOrcamento.objects.all()
    serializer_class = ItemOrcamentoSerializer

class PortfolioViewSet(viewsets.ModelViewSet):
    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer
