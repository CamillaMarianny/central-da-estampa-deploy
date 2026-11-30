
"""Viewsets que disponibilizam os recursos do aplicativo pela API REST."""

from rest_framework import viewsets
from rest_framework.parsers import (
    JSONParser,
    FormParser,
    MultiPartParser,
)
from rest_framework.permissions import AllowAny, IsAdminUser  # Define acesso público à criação e acesso administrativo às consultas.

from .models import (
    Categoria,
    Cliente,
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
    PortfolioSerializer,
    ProdutoImagemSerializer,
    ProdutoSerializer,
    SolicitacaoOrcamentoSerializer,
)


# Cada viewset oferece operações de consulta, criação, edição e remoção do recurso.
class PublicReadAdminWriteViewSet(viewsets.ModelViewSet):
    """
    Classe-base para recursos com consulta pública e alterações administrativas.

    Visitantes podem listar e visualizar registros.
    Somente administradores podem criar, editar ou excluir registros.
    """

    def get_permissions(self):
        # list: consulta todos os registros disponíveis.
        # retrieve: consulta um registro específico pelo ID.
        if self.action in ["list", "retrieve"]:
            permission_classes = [AllowAny]
        else:
            # create, update, partial_update e destroy exigem administrador.
            # IsAdminUser verifica se o usuário está autenticado e possui is_staff=True.
            permission_classes = [IsAdminUser]

        # Instancia e retorna as permissões correspondentes à operação solicitada.
        return [permission() for permission in permission_classes]


class CategoriaViewSet(PublicReadAdminWriteViewSet):
    """Disponibiliza operações da API para categorias."""

    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer

    def get_queryset(self):
        # Administradores precisam visualizar todas as categorias,
        # inclusive aquelas que foram desativadas.
        if self.request.user.is_staff:
            return Categoria.objects.all()

        # Visitantes visualizam somente categorias ativas.
        return Categoria.objects.filter(ativo=True)


class ProdutoViewSet(PublicReadAdminWriteViewSet):
    """Disponibiliza operações da API para produtos."""

    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer

    def get_queryset(self):
        # Carrega a categoria e as imagens relacionadas antecipadamente.
        # Isso reduz consultas desnecessárias ao banco de dados.
        queryset = (
            Produto.objects
            .select_related("categoria")
            .prefetch_related("imagens")
        )

        # O administrador pode consultar todos os produtos,
        # inclusive os inativos e os vinculados a categorias desativadas.
        if self.request.user.is_staff:
            return queryset

        # O site público recebe somente produtos ativos
        # que também pertencem a categorias ativas.
        return queryset.filter(
            ativo=True,
            categoria__ativo=True
        )


class ProdutoImagemViewSet(PublicReadAdminWriteViewSet):
    """Disponibiliza operações da API para imagens de produtos."""

    queryset = ProdutoImagem.objects.all()
    serializer_class = ProdutoImagemSerializer

    # Permite receber diferentes formatos de requisição:
    # JSONParser: dados enviados em JSON.
    # FormParser: dados de formulários tradicionais.
    # MultiPartParser: arquivos enviados por upload, como imagens.
    parser_classes = [JSONParser, FormParser, MultiPartParser]

    def get_queryset(self):
        # Carrega o produto relacionado para facilitar a consulta das imagens.
        queryset = ProdutoImagem.objects.select_related("produto")

        # Administradores podem visualizar todas as imagens cadastradas.
        if self.request.user.is_staff:
            return queryset

        # Visitantes só podem visualizar imagens de produtos ativos
        # que pertençam a categorias também ativas.
        return queryset.filter(
            produto__ativo=True,
            produto__categoria__ativo=True
        )


class ClienteViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações administrativas para clientes."""

    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer

    # Os dados pessoais dos clientes são restritos à equipe administrativa.
    permission_classes = [IsAdminUser]


class SolicitacaoOrcamentoViewSet(viewsets.ModelViewSet):
    """
    Disponibiliza operações para solicitações de orçamento.

    Visitantes podem criar solicitações sem fazer login.
    Consultas, alterações e exclusões são restritas aos administradores.
    """

    # Carrega o cliente e os itens relacionados antecipadamente.
    # Isso evita consultas repetidas ao banco durante a apresentação dos dados.
    queryset = (
        SolicitacaoOrcamento.objects
        .select_related("cliente")
        .prefetch_related("itens", "itens__produto")
    )

    serializer_class = SolicitacaoOrcamentoSerializer

    def get_permissions(self):
        # A criação é pública porque o visitante precisa conseguir
        # solicitar um orçamento diretamente pelo site.
        if self.action == "create":
            permission_classes = [AllowAny]
        else:
            # Todas as outras operações exigem um administrador.
            permission_classes = [IsAdminUser]

        return [permission() for permission in permission_classes]


class ItemOrcamentoViewSet(viewsets.ModelViewSet):
    """Disponibiliza operações administrativas para itens de orçamento."""

    # Carrega os dados da solicitação e do produto relacionados
    # para facilitar a consulta e evitar consultas adicionais.
    queryset = (
        ItemOrcamento.objects
        .select_related("solicitacao", "produto")
    )

    serializer_class = ItemOrcamentoSerializer

    # Impede que visitantes consultem ou alterem os itens dos orçamentos.
    permission_classes = [IsAdminUser]


class PortfolioViewSet(PublicReadAdminWriteViewSet):
    """Disponibiliza operações da API para trabalhos do portfólio."""

    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer

    def get_queryset(self):
        # Carrega o produto relacionado quando existir.
        queryset = Portfolio.objects.select_related("produto")

        # Administradores podem visualizar todos os trabalhos cadastrados,
        # inclusive aqueles que não estão publicados.
        if self.request.user.is_staff:
            return queryset

        # Visitantes visualizam somente trabalhos publicados/ativos.
        return queryset.filter(ativo=True)