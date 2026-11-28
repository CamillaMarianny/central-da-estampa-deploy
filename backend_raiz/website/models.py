from django.db import models
from django.core.validators import MinValueValidator


class Item(models.Model):
    """Armazena um item simples com nome, descrição e data de criação."""

    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome


class Categoria(models.Model):
    """Agrupa produtos e registra se a categoria está disponível."""

    nome = models.CharField(max_length=100, unique=True)
    descricao = models.TextField(blank=True, null=True)
    ativo = models.BooleanField(default=True)
    criado_em = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.nome

class Produto(models.Model):
    """Representa um produto oferecido para personalização."""

    categoria = models.ForeignKey(Categoria, on_delete=models.RESTRICT, related_name='produtos')
    nome = models.CharField(max_length=150)
    descricao = models.TextField(blank=True, null=True)
    tipo_tecido = models.CharField(max_length=100, blank=True, null=True)
    cores_disponiveis = models.CharField(max_length=255, blank=True, null=True)
    tamanhos_disponiveis = models.CharField(max_length=255, blank=True, null=True)
    quantidade_minima = models.IntegerField(default=1, validators=[MinValueValidator(1)])
    ativo = models.BooleanField(default=True)
    criado_em = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.nome

class ProdutoImagem(models.Model):
    """Relaciona imagens e textos alternativos a um produto."""

    produto = models.ForeignKey(Produto, on_delete=models.CASCADE, related_name='imagens')
    url_imagem = models.CharField(max_length=255)
    texto_alternativo = models.CharField(max_length=150, blank=True, null=True)
    imagem_principal = models.BooleanField(default=False)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Imagem de {self.produto.nome}"

class Cliente(models.Model):
    """Armazena os dados de contato de um cliente."""

    nome = models.CharField(max_length=150)
    telefone = models.CharField(max_length=20)
    email = models.EmailField(max_length=150, blank=True, null=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome

class SolicitacaoOrcamento(models.Model):
    """Registra o pedido de orçamento e seu andamento."""

    # Define os estados possíveis para acompanhar cada solicitação.
    STATUS_CHOICES = [
        ('pendente', 'Pendente'),
        ('em_atendimento', 'Em Atendimento'),
        ('finalizada', 'Finalizada'),
        ('cancelada', 'Cancelada'),
    ]
    cliente = models.ForeignKey(Cliente, on_delete=models.RESTRICT, related_name='solicitacoes')
    data_solicitacao = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pendente')
    observacoes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Orçamento #{self.id} - {self.cliente.nome}"

class ItemOrcamento(models.Model):
    """Descreve um produto, quantidade e personalização de um orçamento."""

    solicitacao = models.ForeignKey(SolicitacaoOrcamento, on_delete=models.CASCADE, related_name='itens')
    produto = models.ForeignKey(Produto, on_delete=models.RESTRICT)
    quantidade = models.IntegerField(validators=[MinValueValidator(1)])
    tamanho = models.CharField(max_length=50, blank=True, null=True)
    cor = models.CharField(max_length=50, blank=True, null=True)
    observacoes_personalizacao = models.TextField(blank=True, null=True)
    referencia_arte = models.CharField(max_length=255, blank=True, null=True)

    def __str__(self):
        return f"{self.quantidade}x {self.produto.nome} (Soli. #{self.solicitacao.id})"

class Portfolio(models.Model):
    """Registra um trabalho publicado no portfólio da empresa."""

    produto = models.ForeignKey(Produto, on_delete=models.SET_NULL, blank=True, null=True, related_name='portfolio_itens')
    titulo = models.CharField(max_length=150)
    descricao = models.TextField(blank=True, null=True)
    url_imagem = models.CharField(max_length=255)
    data_publicacao = models.DateTimeField(auto_now_add=True)
    ativo = models.BooleanField(default=True)

    def __str__(self):
        return self.titulo

