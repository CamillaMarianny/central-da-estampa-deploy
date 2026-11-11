from django.contrib import admin
from .models import Categoria, Produto, ProdutoImagem, Cliente, SolicitacaoOrcamento, ItemOrcamento, Portfolio

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'ativo', 'criado_em')
    list_filter = ('ativo',)
    search_fields = ('nome',)

class ProdutoImagemInline(admin.TabularInline):
    model = ProdutoImagem
    extra = 1

@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'categoria', 'quantidade_minima', 'ativo')
    list_filter = ('categoria', 'ativo', 'tipo_tecido')
    search_fields = ('nome', 'descricao')
    inlines = [ProdutoImagemInline]

@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'telefone', 'email', 'criado_em')
    search_fields = ('nome', 'email', 'telefone')

admin.site.register(ProdutoImagem)
admin.site.register(SolicitacaoOrcamento)
admin.site.register(ItemOrcamento)
admin.site.register(Portfolio)
