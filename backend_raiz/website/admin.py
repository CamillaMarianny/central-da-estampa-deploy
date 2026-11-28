"""Configura os modelos e as colunas exibidas no painel administrativo."""

from django.contrib import admin
from .models import (
    Categoria,
    Cliente,
    ItemOrcamento,
    Portfolio,
    Produto,
    ProdutoImagem,
    SolicitacaoOrcamento,
)

# Personaliza a listagem de categorias com colunas, filtro e busca.
@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'ativo', 'criado_em')
    list_filter = ('ativo',)
    search_fields = ('nome',)

# Exibe informações úteis para localizar e filtrar produtos.
@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'categoria', 'quantidade_minima', 'ativo')
    list_filter = ('categoria', 'ativo', 'tipo_tecido')
    search_fields = ('nome', 'descricao')

# Facilita a consulta dos dados de contato dos clientes.
@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'telefone', 'email', 'criado_em')
    search_fields = ('nome', 'email', 'telefone')

# Registra no painel os demais modelos sem configurações adicionais.
admin.site.register(ProdutoImagem)
admin.site.register(SolicitacaoOrcamento)
admin.site.register(ItemOrcamento)
admin.site.register(Portfolio)
