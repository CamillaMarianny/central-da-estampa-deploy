"""Serializadores e exemplos usados pela API e pela documentação OpenAPI."""

from drf_spectacular.utils import OpenApiExample, extend_schema_serializer  # Importa recursos para documentar exemplos de entrada e saída.
from rest_framework import serializers  # Importa os serializadores do Django REST Framework.

from .models import Categoria, Cliente, Item, ItemOrcamento, Portfolio, Produto, ProdutoImagem, SolicitacaoOrcamento  # Importa os modelos expostos pelos endpoints.


def _resource_examples(resource_name, request_data, response_data):  # Agrupa exemplos de requisição e resposta para um recurso.
    return [  # Devolve exemplos separados para entrada e saída na documentação.
        OpenApiExample(  # Cria um exemplo que aparece no corpo de requisição.
            name=f"Requisição - {resource_name}",  # Nomeia o exemplo de entrada.
            summary=f"Exemplo de criação de {resource_name}.",  # Resume a finalidade do exemplo.
            value=request_data,  # Define os campos enviados pelo cliente.
            request_only=True,  # Exibe este exemplo apenas nas requisições.
        ),  # Finaliza o exemplo de requisição.
        OpenApiExample(  # Cria um exemplo que aparece no corpo de resposta.
            name=f"Resposta - {resource_name}",  # Nomeia o exemplo de saída.
            summary=f"Exemplo de resposta de {resource_name}.",  # Resume a finalidade do exemplo.
            value=response_data,  # Define os campos devolvidos pela API.
            response_only=True,  # Exibe este exemplo apenas nas respostas.
        ),  # Finaliza o exemplo de resposta.
    ]  # Finaliza a lista de exemplos.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de Item.
    "Item",  # Identifica o recurso documentado.
    {"nome": "Camiseta personalizada", "descricao": "Camiseta estampada sob encomenda."},  # Exemplifica os campos obrigatórios de entrada.
    {"id": 1, "nome": "Camiseta personalizada", "descricao": "Camiseta estampada sob encomenda.", "criado_em": "2026-01-01T10:00:00Z"},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class ItemSerializer(serializers.ModelSerializer):  # Converte itens entre modelos Django e JSON.
    """Serializa os campos do modelo Item."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = Item  # Associa o serializador ao modelo Item.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de Categoria.
    "Categoria",  # Identifica o recurso documentado.
    {"nome": "Camisetas", "descricao": "Peças personalizadas.", "ativo": True},  # Exemplifica os campos de entrada da categoria.
    {"id": 1, "nome": "Camisetas", "descricao": "Peças personalizadas.", "ativo": True, "criado_em": "2026-01-01T10:00:00Z", "atualizado_em": "2026-01-01T10:00:00Z"},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class CategoriaSerializer(serializers.ModelSerializer):  # Converte categorias entre modelos Django e JSON.
    """Serializa os campos do modelo Categoria."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = Categoria  # Associa o serializador ao modelo Categoria.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de Produto.
    "Produto",  # Identifica o recurso documentado.
    {"categoria": 1, "nome": "Camiseta básica", "descricao": "Camiseta para personalização.", "quantidade_minima": 1, "ativo": True},  # Exemplifica os campos de entrada do produto.
    {"id": 1, "categoria": 1, "nome": "Camiseta básica", "descricao": "Camiseta para personalização.", "tipo_tecido": None, "cores_disponiveis": None, "tamanhos_disponiveis": None, "quantidade_minima": 1, "ativo": True, "criado_em": "2026-01-01T10:00:00Z", "atualizado_em": "2026-01-01T10:00:00Z"},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class ProdutoSerializer(serializers.ModelSerializer):  # Converte produtos entre modelos Django e JSON.
    """Serializa os campos do modelo Produto."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = Produto  # Associa o serializador ao modelo Produto.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de ProdutoImagem.
    "ProdutoImagem",  # Identifica o recurso documentado.
    {"produto": 1, "url_imagem": "https://exemplo.com/camiseta.jpg", "texto_alternativo": "Camiseta azul", "imagem_principal": True},  # Exemplifica os campos de entrada da imagem.
    {"id": 1, "produto": 1, "url_imagem": "https://exemplo.com/camiseta.jpg", "texto_alternativo": "Camiseta azul", "imagem_principal": True, "criado_em": "2026-01-01T10:00:00Z"},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class ProdutoImagemSerializer(serializers.ModelSerializer):  # Converte imagens de produto entre modelos Django e JSON.
    """Serializa os campos do modelo ProdutoImagem."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = ProdutoImagem  # Associa o serializador ao modelo ProdutoImagem.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de Cliente.
    "Cliente",  # Identifica o recurso documentado.
    {"nome": "Ana Silva", "telefone": "61999990000", "email": "ana@example.com"},  # Exemplifica os campos de entrada do cliente.
    {"id": 1, "nome": "Ana Silva", "telefone": "61999990000", "email": "ana@example.com", "criado_em": "2026-01-01T10:00:00Z"},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class ClienteSerializer(serializers.ModelSerializer):  # Converte clientes entre modelos Django e JSON.
    """Serializa os campos do modelo Cliente."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = Cliente  # Associa o serializador ao modelo Cliente.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de ItemOrcamento.
    "ItemOrcamento",  # Identifica o recurso documentado.
    {"solicitacao": 1, "produto": 1, "quantidade": 2, "tamanho": "M", "cor": "Azul"},  # Exemplifica os campos de entrada do item.
    {"id": 1, "solicitacao": 1, "produto": 1, "quantidade": 2, "tamanho": "M", "cor": "Azul", "observacoes_personalizacao": None, "referencia_arte": None},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class ItemOrcamentoSerializer(serializers.ModelSerializer):  # Converte itens de orçamento entre modelos Django e JSON.
    """Serializa os campos do modelo ItemOrcamento."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = ItemOrcamento  # Associa o serializador ao modelo ItemOrcamento.
        fields = "__all__"  # Expõe todos os campos do modelo.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de SolicitacaoOrcamento.
    "SolicitacaoOrcamento",  # Identifica o recurso documentado.
    {"cliente": 1, "status": "pendente", "observacoes": "Solicito orçamento para camisetas."},  # Exemplifica os campos de entrada da solicitação.
    {"id": 1, "cliente": 1, "data_solicitacao": "2026-01-01T10:00:00Z", "status": "pendente", "observacoes": "Solicito orçamento para camisetas.", "itens": []},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class SolicitacaoOrcamentoSerializer(serializers.ModelSerializer):  # Converte solicitações de orçamento entre modelos Django e JSON.
    """Inclui os itens associados ao orçamento apenas para leitura."""  # Explica o campo relacionado somente para leitura.

    itens = ItemOrcamentoSerializer(many=True, read_only=True)  # Inclui os itens existentes sem permitir criá-los neste endpoint.

    class Meta:  # Declara as opções do serializador.
        model = SolicitacaoOrcamento  # Associa o serializador ao modelo SolicitacaoOrcamento.
        fields = "__all__"  # Expõe todos os campos do modelo e o relacionamento somente para leitura.


@extend_schema_serializer(examples=_resource_examples(  # Associa exemplos de entrada e saída ao esquema de Portfolio.
    "Portfolio",  # Identifica o recurso documentado.
    {"produto": 1, "titulo": "Camiseta para evento", "descricao": "Estampa personalizada para evento.", "url_imagem": "https://exemplo.com/portfolio.jpg", "ativo": True},  # Exemplifica os campos de entrada do portfólio.
    {"id": 1, "produto": 1, "titulo": "Camiseta para evento", "descricao": "Estampa personalizada para evento.", "url_imagem": "https://exemplo.com/portfolio.jpg", "data_publicacao": "2026-01-01T10:00:00Z", "ativo": True},  # Exemplifica a resposta completa.
))  # Finaliza os exemplos do serializador.
class PortfolioSerializer(serializers.ModelSerializer):  # Converte trabalhos do portfólio entre modelos Django e JSON.
    """Serializa os campos do modelo Portfolio."""  # Explica a função deste serializador.

    class Meta:  # Declara as opções do serializador.
        model = Portfolio  # Associa o serializador ao modelo Portfolio.
        fields = "__all__"  # Expõe todos os campos do modelo.
