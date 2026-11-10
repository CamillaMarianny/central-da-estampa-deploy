from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from website.views import ItemViewSet
from website.views import (
    CategoriaViewSet, ProdutoViewSet, ProdutoImagemViewSet, 
    ClienteViewSet, SolicitacaoOrcamentoViewSet, ItemOrcamentoViewSet, PortfolioViewSet
)

router = DefaultRouter()
router.register(r'itens', ItemViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'produtos', ProdutoViewSet)
router.register(r'produto-imagens', ProdutoImagemViewSet)
router.register(r'clientes', ClienteViewSet)
router.register(r'solicitacoes-orcamento', SolicitacaoOrcamentoViewSet)
router.register(r'itens-orcamento', ItemOrcamentoViewSet)
router.register(r'portfolio', PortfolioViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

# Customização dos textos da interface do Admin
admin.site.site_header = "Central da Estampa - Administração"
admin.site.site_title = "Painel Central da Estampa"
admin.site.index_title = "Gerenciamento do Banco de Dados da API"

