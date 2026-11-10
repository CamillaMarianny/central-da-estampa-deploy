# from django.contrib import admin
# from .models import Categoria, Produto, ProdutoImagem, Cliente, SolicitacaoOrcamento, ItemOrcamento, Portfolio

# # Registro simples de todas as tabelas no painel de administração
# admin.site.register(Categoria)
# admin.site.register(Produto)
# admin.site.register(ProdutoImagem)
# admin.site.register(Cliente)
# admin.site.register(SolicitacaoOrcamento)
# admin.site.register(ItemOrcamento)
# admin.site.register(Portfolio)

from django.contrib import admin
from .models import Categoria, Produto, ProdutoImagem, Cliente, SolicitacaoOrcamento, ItemOrcamento, Portfolio

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'ativo', 'criado_em') # Colunas que aparecem na listagem
    list_filter = ('ativo',)                           # Filtro lateral
    search_fields = ('nome',)                          # Barra de busca

@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'categoria', 'quantidade_minima', 'ativo')
    list_filter = ('categoria', 'ativo', 'tipo_tecido')
    search_fields = ('nome', 'descricao')

@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'telefone', 'email', 'criado_em')
    search_fields = ('nome', 'email', 'telefone')

# Registros padrão para as tabelas menores
admin.site.register(ProdutoImagem)
admin.site.register(SolicitacaoOrcamento)
admin.site.register(ItemOrcamento)
admin.site.register(Portfolio)
