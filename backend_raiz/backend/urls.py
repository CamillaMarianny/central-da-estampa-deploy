"""Rotas administrativas e endpoints da API do projeto."""

from django.contrib import admin
from django.urls import path, include

# Importa as views do esquema, Swagger UI e Redoc.
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularRedocView,
    SpectacularSwaggerView,
)
# Roteador responsável por gerar automaticamente as rotas dos ViewSets.
from rest_framework.routers import DefaultRouter

# Endpoint de autenticação que gera um token a partir de usuário e senha.
from rest_framework.authtoken.views import obtain_auth_token


# Importa os ViewSets responsáveis pelas operações de cada recurso da API.
from website.views import (
    CategoriaViewSet,
    ClienteViewSet,
    ItemOrcamentoViewSet,
    PortfolioViewSet,
    ProdutoImagemViewSet,
    ProdutoViewSet,
    SolicitacaoOrcamentoViewSet,
)

# Centraliza os endpoints REST para que o roteador gere as rotas de cada recurso.
router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'produtos', ProdutoViewSet)
router.register(r'produto-imagens', ProdutoImagemViewSet)
router.register(r'clientes', ClienteViewSet)
router.register(r'solicitacoes-orcamento', SolicitacaoOrcamentoViewSet)
router.register(r'itens-orcamento', ItemOrcamentoViewSet)
router.register(r'portfolio', PortfolioViewSet)

# Expõe o painel administrativo e os recursos da API sob o prefixo /api/.
urlpatterns = [
    # Painel administrativo nativo do Django.
    path('admin/', admin.site.urls),

    # Autenticação da API.
    # Recebe username e password e retorna um token de acesso
    # para autenticar as próximas requisições administrativas.
    path(
        'api/auth/token/',
        obtain_auth_token,
        name='api-token-auth'
    ),

    # Disponibiliza o esquema OpenAPI com a descrição dos endpoints,
    # parâmetros, campos e respostas da API.
    path(
        'api/schema/',
        SpectacularAPIView.as_view(),
        name='schema'
    ),

    # Interface Swagger para visualizar e testar as requisições da API.
    path(
        'api/docs/',
        SpectacularSwaggerView.as_view(url_name='schema'),
        name='swagger-ui'
    ),

    # Interface alternativa de documentação da API.
    path(
        'api/redoc/',
        SpectacularRedocView.as_view(url_name='schema'),
        name='redoc'
    ),

    # Inclui todas as rotas criadas pelo DefaultRouter sob o prefixo /api/.
    path('api/', include(router.urls)),
]

# Personaliza os textos exibidos no painel administrativo do Django.
admin.site.site_header = "Central da Estampa - Administração"
admin.site.site_title = "Painel Central da Estampa"
admin.site.index_title = "Gerenciamento do Banco de Dados da API"

