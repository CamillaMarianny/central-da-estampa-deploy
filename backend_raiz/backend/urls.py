"""Rotas administrativas e endpoints da API do projeto."""

from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView  # Importa as views do esquema, Swagger UI e Redoc.
from rest_framework.routers import DefaultRouter
from rest_framework.authtoken.views import obtain_auth_token  # Importa o endpoint que emite tokens de acesso.
from website.views import (
    CategoriaViewSet,
    ClienteViewSet,
    ItemOrcamentoViewSet,
    ItemViewSet,
    PortfolioViewSet,
    ProdutoImagemViewSet,
    ProdutoViewSet,
    SolicitacaoOrcamentoViewSet,
)

# Centraliza os endpoints REST para que o roteador gere as rotas de cada recurso.
router = DefaultRouter()
router.register(r'itens', ItemViewSet)
router.register(r'categorias', CategoriaViewSet)
router.register(r'produtos', ProdutoViewSet)
router.register(r'produto-imagens', ProdutoImagemViewSet)
router.register(r'clientes', ClienteViewSet)
router.register(r'solicitacoes-orcamento', SolicitacaoOrcamentoViewSet)
router.register(r'itens-orcamento', ItemOrcamentoViewSet)
router.register(r'portfolio', PortfolioViewSet)

# Expõe o painel administrativo e os recursos da API sob o prefixo /api/.
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/token/', obtain_auth_token, name='api-token-auth'),  # Permite obter token com usuário e senha válidos.
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),  # Disponibiliza o esquema OpenAPI da API.
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),  # Disponibiliza a interface Swagger.
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),  # Disponibiliza uma interface alternativa da documentação.
    path('api/', include(router.urls)),
]

# Personaliza os textos exibidos no painel administrativo do Django.
admin.site.site_header = "Central da Estampa - Administração"
admin.site.site_title = "Painel Central da Estampa"
admin.site.index_title = "Gerenciamento do Banco de Dados da API"

