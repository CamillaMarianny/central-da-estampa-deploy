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


# Categorias: permite consultar, pesquisar e filtrar os registros.
@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ("id", "nome", "ativo", "criado_em")
    list_filter = ("ativo",)
    search_fields = ("nome",)


# Produtos: facilita a administração do catálogo.
@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "nome",
        "categoria",
        "tipo",
        "quantidade_minima",
        "ativo",
    )
    list_filter = ("categoria", "ativo", "tipo")
    search_fields = ("nome", "descricao")


# Clientes: facilita a consulta dos dados cadastrados.
@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ("id", "nome", "telefone", "email", "criado_em")
    search_fields = ("nome", "email", "telefone")


# Registra os demais modelos no painel administrativo.
admin.site.register(ProdutoImagem)
admin.site.register(SolicitacaoOrcamento)
admin.site.register(ItemOrcamento)
admin.site.register(Portfolio)