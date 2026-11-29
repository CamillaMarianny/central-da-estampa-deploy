"""Configurações gerais do projeto Django da Central da Estampa."""

import os  # Lê variáveis de ambiente usadas pela configuração local e de produção.
from pathlib import Path  # Manipula caminhos do sistema de arquivos de forma portátil.

import dj_database_url  # Converte DATABASE_URL em configuração de banco compatível com Django.
from django.core.exceptions import ImproperlyConfigured  # Sinaliza configurações obrigatórias ausentes.
from django.core.management.utils import get_random_secret_key  # Gera uma chave temporária apenas para desenvolvimento.

BASE_DIR = Path(__file__).resolve().parent.parent  # Localiza a pasta raiz do projeto Django.

DEBUG = os.getenv("DEBUG", "true").strip().lower() in {"1", "true", "yes"}  # Mantém DEBUG ativo localmente e permite desativá-lo por ambiente.
SECRET_KEY = os.getenv("SECRET_KEY")  # Obtém a chave secreta sem armazená-la no repositório.
if not SECRET_KEY and DEBUG:  # Permite iniciar o ambiente local sem configurar uma chave persistente.
    SECRET_KEY = get_random_secret_key()  # Gera uma chave efêmera que não é usada em produção.
if not SECRET_KEY:  # Impede que a aplicação de produção use uma chave ausente.
    raise ImproperlyConfigured("Defina SECRET_KEY no ambiente antes de iniciar o Django.")  # Explica como corrigir a configuração.

ALLOWED_HOSTS = [host.strip() for host in os.getenv("ALLOWED_HOSTS", "").split(",") if host.strip()]  # Lê somente os domínios permitidos definidos por ambiente.
if DEBUG and not ALLOWED_HOSTS:  # Fornece hosts locais seguros quando não há configuração explícita.
    ALLOWED_HOSTS = ["localhost", "127.0.0.1", "[::1]", "testserver"]  # Permite execução local e testes.
if not DEBUG and not ALLOWED_HOSTS:  # Evita iniciar produção sem uma lista explícita de domínios.
    raise ImproperlyConfigured("Defina ALLOWED_HOSTS com os domínios da aplicação em produção.")  # Indica o ajuste necessário.

INSTALLED_APPS = [  # Registra os aplicativos internos e as bibliotecas usadas pela aplicação.
    "django.contrib.admin",  # Habilita o painel administrativo.
    "django.contrib.auth",  # Habilita usuários e permissões do Django.
    "django.contrib.contenttypes",  # Habilita o framework de tipos de conteúdo do Django.
    "django.contrib.sessions",  # Habilita sessões do Django.
    "django.contrib.messages",  # Habilita mensagens temporárias do Django.
    "django.contrib.staticfiles",  # Habilita a coleta de arquivos estáticos.
    "rest_framework",  # Habilita a API Django REST Framework.
    "rest_framework.authtoken",  # Habilita autenticação por token do DRF.
    "drf_spectacular",  # Habilita geração de documentação OpenAPI.
    "corsheaders",  # Habilita controle de acesso entre origens.
    "website",  # Registra os modelos e endpoints do projeto.
]  # Finaliza a lista de aplicativos registrados.

MIDDLEWARE = [  # Define os componentes que processam as requisições HTTP.
    "corsheaders.middleware.CorsMiddleware",  # Adiciona cabeçalhos CORS antes do middleware comum.
    "django.middleware.security.SecurityMiddleware",  # Aplica cabeçalhos e proteções de segurança do Django.
    "django.contrib.sessions.middleware.SessionMiddleware",  # Mantém o suporte a sessões.
    "django.middleware.common.CommonMiddleware",  # Aplica funcionalidades HTTP comuns do Django.
    "django.middleware.csrf.CsrfViewMiddleware",  # Protege formulários contra requisições CSRF.
    "django.contrib.auth.middleware.AuthenticationMiddleware",  # Associa usuários autenticados às requisições.
    "django.contrib.messages.middleware.MessageMiddleware",  # Disponibiliza mensagens temporárias nas requisições.
    "django.middleware.clickjacking.XFrameOptionsMiddleware",  # Protege as páginas contra clickjacking.
]  # Finaliza a cadeia de middlewares.
if not DEBUG:  # Inclui o servidor de arquivos estáticos somente na configuração de produção.
    MIDDLEWARE.insert(2, "whitenoise.middleware.WhiteNoiseMiddleware")  # Posiciona WhiteNoise após o middleware de segurança.

ROOT_URLCONF = "backend.urls"  # Aponta para as rotas principais do projeto.

TEMPLATES = [  # Configura a renderização dos templates usados pelo painel Django.
    {  # Inicia as opções do mecanismo de templates.
        "BACKEND": "django.template.backends.django.DjangoTemplates",  # Usa o renderizador padrão do Django.
        "DIRS": [],  # Não define diretórios extras de templates.
        "APP_DIRS": True,  # Procura templates dentro dos aplicativos instalados.
        "OPTIONS": {  # Inicia as opções adicionais do renderizador.
            "context_processors": [  # Registra dados compartilhados com os templates.
                "django.template.context_processors.request",  # Disponibiliza a requisição atual.
                "django.contrib.auth.context_processors.auth",  # Disponibiliza usuário e permissões.
                "django.contrib.messages.context_processors.messages",  # Disponibiliza mensagens temporárias.
            ],  # Finaliza a lista de context processors.
        },  # Finaliza as opções adicionais.
    },  # Finaliza as opções do mecanismo de templates.
]  # Finaliza a configuração de templates.

WSGI_APPLICATION = "backend.wsgi.application"  # Define a aplicação WSGI usada pelo Gunicorn no Render.

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()  # Obtém a conexão externa sem expor credenciais no código.
if DATABASE_URL:  # Usa o banco indicado pela hospedagem quando a variável estiver configurada.
    DATABASES = {  # Inicia a configuração de bancos de dados do Django.
        "default": dj_database_url.parse(DATABASE_URL, conn_max_age=600, ssl_require=not DEBUG),  # Ativa conexões reutilizáveis e exige SSL fora do modo de desenvolvimento.
    }  # Finaliza a configuração do banco externo.
else:  # Mantém SQLite para desenvolvimento local sem configuração adicional.
    DATABASES = {  # Inicia a configuração do banco de desenvolvimento.
        "default": {  # Define o banco padrão do projeto.
            "ENGINE": "django.db.backends.sqlite3",  # Usa SQLite no ambiente local.
            "NAME": BASE_DIR / "db.sqlite3",  # Armazena o banco local dentro da raiz do Django.
        },  # Finaliza a configuração do banco padrão.
    }  # Finaliza a configuração de bancos de dados.

AUTH_PASSWORD_VALIDATORS = [  # Registra os validadores de senha fornecidos pelo Django.
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},  # Evita senhas semelhantes aos dados do usuário.
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},  # Exige o tamanho mínimo configurado pelo Django.
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},  # Recusa senhas comuns.
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},  # Recusa senhas compostas apenas por números.
]  # Finaliza os validadores de senha.

LANGUAGE_CODE = "pt-br"  # Define português brasileiro para as mensagens do Django.
TIME_ZONE = "America/Sao_Paulo"  # Define o fuso horário usado na aplicação.
USE_I18N = True  # Habilita internacionalização.
USE_TZ = True  # Mantém datas com suporte a fuso horário.

STATIC_URL = "/static/"  # Define o prefixo público dos arquivos estáticos.
STATIC_ROOT = BASE_DIR / "staticfiles"  # Define o destino de collectstatic usado na hospedagem.
STORAGES = {  # Configura os mecanismos de armazenamento do Django.
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},  # Mantém o armazenamento padrão de arquivos.
    "staticfiles": {  # Configura o armazenamento dos arquivos estáticos.
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage" if not DEBUG else "django.contrib.staticfiles.storage.StaticFilesStorage",  # Usa arquivos versionados e compactados em produção.
    },  # Finaliza o armazenamento de arquivos estáticos.
}  # Finaliza os mecanismos de armazenamento.

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"  # Mantém o tipo de chave primária já usado pelas migrações.
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"  # Mantém e-mails direcionados ao console durante o desenvolvimento.

REST_FRAMEWORK = {  # Define as regras padrão da API REST.
    "DEFAULT_AUTHENTICATION_CLASSES": [  # Habilita os mecanismos de autenticação aceitos pela API.
        "rest_framework.authentication.TokenAuthentication",  # Aceita tokens no cabeçalho Authorization.
        "rest_framework.authentication.SessionAuthentication",  # Mantém autenticação por sessão no painel navegável do DRF.
    ],  # Finaliza a lista de mecanismos de autenticação.
    "DEFAULT_PERMISSION_CLASSES": [  # Define a política padrão de acesso aos endpoints.
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",  # Mantém GET público e exige autenticação para alterações.
    ],  # Finaliza a política padrão de permissões.
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",  # Gera o esquema OpenAPI para os endpoints REST.
}  # Finaliza as configurações do Django REST Framework.

SPECTACULAR_SETTINGS = {  # Define os metadados e opções da documentação OpenAPI.
    "TITLE": "API Central da Estampa",  # Exibe o nome da API na documentação.
    "DESCRIPTION": "API de catálogo, clientes, orçamentos e portfólio da Central da Estampa. Consultas GET são públicas; operações de escrita exigem token no cabeçalho Authorization: Token <token>.",  # Explica a finalidade e o uso da autenticação.
    "VERSION": "1.0.0",  # Identifica a versão inicial documentada da API.
    "SERVE_INCLUDE_SCHEMA": False,  # Evita listar o próprio endpoint do esquema como operação da API.
    "COMPONENT_SPLIT_REQUEST": True,  # Separa os formatos de entrada e saída na documentação.
}  # Finaliza as opções de documentação.

CORS_ALLOWED_ORIGINS = [origin.strip() for origin in os.getenv("CORS_ALLOWED_ORIGINS", "").split(",") if origin.strip()]  # Restringe origens de produção às URLs configuradas no ambiente.
CORS_ALLOW_ALL_ORIGINS = DEBUG  # Permite qualquer origem somente durante o desenvolvimento local.
CSRF_TRUSTED_ORIGINS = [origin.strip() for origin in os.getenv("CSRF_TRUSTED_ORIGINS", "").split(",") if origin.strip()]  # Lê origens HTTPS confiáveis para formulários administrativos.


SECURE_SSL_REDIRECT = not DEBUG  # Redireciona requisições de produção para HTTPS.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https") if not DEBUG else None  # Reconhece HTTPS encaminhado pelo proxy do Render.
SESSION_COOKIE_SECURE = not DEBUG  # Envia cookies de sessão somente por HTTPS em produção.
CSRF_COOKIE_SECURE = not DEBUG  # Envia cookies CSRF somente por HTTPS em produção.
SECURE_HSTS_SECONDS = 31536000 if not DEBUG else 0  # Exige HTTPS por um ano em produção.
SECURE_HSTS_INCLUDE_SUBDOMAINS = False  # Evita aplicar HSTS aos demais subdomínios compartilhados do Render.
SECURE_HSTS_PRELOAD = False  # Não solicita pré-carregamento HSTS para um domínio compartilhado da hospedagem.
SECURE_CONTENT_TYPE_NOSNIFF = True  # Impede que o navegador tente adivinhar o tipo de conteúdo.
SECURE_REFERRER_POLICY = "strict-origin-when-cross-origin"  # Limita informações de referência enviadas a outros domínios.
X_FRAME_OPTIONS = "DENY"  # Impede que páginas do Django sejam incorporadas em frames.

# Configurações de CORS para comunicação com o Front-end
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
     "https://central-da-estampa-six.vercel.app",
    "https://central-da-estampa-central-da-estampa.vercel.app",
]

# Libera automaticamente qualquer link de preview gerado pela Vercel
CORS_ALLOWED_ORIGIN_REGEXES = [
    r"^https://central-da-estampa-.*\.vercel\.app$",
]

# Permite adicionar a URL do front-end publicado (ex: Vercel) via variável de ambiente no Render
FRONTEND_URL = os.environ.get("FRONTEND_URL")
if FRONTEND_URL:
    CORS_ALLOWED_ORIGINS.append(FRONTEND_URL)
