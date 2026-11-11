from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView
from rest_framework.routers import DefaultRouter
from website.views import (
    CategoriaViewSet, ProdutoViewSet, ProdutoImagemViewSet, 
    ClienteViewSet, SolicitacaoOrcamentoViewSet, ItemOrcamentoViewSet, PortfolioViewSet
)

router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'produtos', ProdutoViewSet)
router.register(r'produto-imagens', ProdutoImagemViewSet)
router.register(r'clientes', ClienteViewSet)
router.register(r'solicitacoes-orcamento', SolicitacaoOrcamentoViewSet)
router.register(r'itens-orcamento', ItemOrcamentoViewSet)
router.register(r'portfolio', PortfolioViewSet)

urlpatterns = [
    path('', RedirectView.as_view(url='/api/', permanent=False)),
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

admin.site.site_header = "Central da Estampa - Administração"
admin.site.site_title = "Painel Central da Estampa"
admin.site.index_title = "Gerenciamento do Banco de Dados da API"

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
