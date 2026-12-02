import os
from pathlib import Path

import dj_database_url
from django.core.exceptions import ImproperlyConfigured
from django.core.management.utils import get_random_secret_key


# Caminho principal do projeto.
BASE_DIR = Path(__file__).resolve().parent.parent


# CONFIGURAÇÕES DO AMBIENTE E SEGURANÇA
# DEBUG controla o modo de desenvolvimento ou produção.
DEBUG = os.getenv("DEBUG", "true").strip().lower() in {"1", "true", "yes"}

# A chave secreta protege recursos internos do Django.
SECRET_KEY = os.getenv("SECRET_KEY")

if not SECRET_KEY:
    if DEBUG:
        SECRET_KEY = get_random_secret_key()
    else:
        raise ImproperlyConfigured(
            "A variável SECRET_KEY precisa ser configurada em produção."
        )

# Define quais domínios podem acessar o backend.
ALLOWED_HOSTS = [
    host.strip()
    for host in os.getenv("ALLOWED_HOSTS", "").split(",")
    if host.strip()
]

if DEBUG and not ALLOWED_HOSTS:
    ALLOWED_HOSTS = ["localhost", "127.0.0.1", "[::1]", "testserver"]

if not DEBUG and not ALLOWED_HOSTS:
    raise ImproperlyConfigured(
        "A variável ALLOWED_HOSTS precisa ser configurada em produção."
    )


# APLICATIVOS DO PROJETO
# Inclui os recursos nativos do Django e as bibliotecas utilizadas pela API.
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "cloudinary_storage",
    "cloudinary",
    "django.contrib.staticfiles",

    "rest_framework",
    "rest_framework.authtoken",
    "drf_spectacular",
    "corsheaders",

    "website",
]


# MIDDLEWARE
# Processa as requisições, sessões, autenticação e segurança.
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

# O WhiteNoise permite servir arquivos estáticos em produção.
if not DEBUG:
    MIDDLEWARE.insert(
        2,
        "whitenoise.middleware.WhiteNoiseMiddleware"
    )


# CONFIGURAÇÕES GERAIS DO DJANGO
ROOT_URLCONF = "backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "backend.wsgi.application"


# BANCO DE DADOS
# Utiliza PostgreSQL quando DATABASE_URL estiver configurada.
# Sem ela, utiliza SQLite para facilitar o desenvolvimento local.
DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL:
    DATABASES = {
        "default": dj_database_url.parse(
            DATABASE_URL,
            conn_max_age=600,
            ssl_require=not DEBUG,
        )
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }


# VALIDAÇÃO DE SENHAS
# Define critérios mínimos para proteger as contas cadastradas.
AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]


# IDIOMA E FUSO HORÁRIO
LANGUAGE_CODE = "pt-br"
TIME_ZONE = "America/Sao_Paulo"
USE_I18N = True
USE_TZ = True


# ARQUIVOS ESTÁTICOS E MÍDIA
# Arquivos estáticos são recursos do sistema, como CSS e JavaScript.
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# Arquivos de mídia são enviados pelos usuários, como imagens de produtos.
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

CLOUDINARY_STORAGE = {
    "CLOUD_NAME": os.getenv("CLOUDINARY_CLOUD_NAME"),
    "API_KEY": os.getenv("CLOUDINARY_API_KEY"),
    "API_SECRET": os.getenv("CLOUDINARY_API_SECRET"),
}

USE_CLOUDINARY = bool(os.getenv("CLOUDINARY_CLOUD_NAME"))

STORAGES = {
    "default": {
        "BACKEND": (
            "cloudinary_storage.storage.MediaCloudinaryStorage"
            if USE_CLOUDINARY
            else "django.core.files.storage.FileSystemStorage"
        ),
    },
    "staticfiles": {
        "BACKEND": (
            "whitenoise.storage.CompressedManifestStaticFilesStorage"
            if not DEBUG
            else "django.contrib.staticfiles.storage.StaticFilesStorage"
        ),
    },
}

# Compatibilidade exigida pelo django-cloudinary-storage
if USE_CLOUDINARY:
    DEFAULT_FILE_STORAGE = "cloudinary_storage.storage.MediaCloudinaryStorage"
STATICFILES_STORAGE = (
    "whitenoise.storage.CompressedManifestStaticFilesStorage"
    if not DEBUG
    else "django.contrib.staticfiles.storage.StaticFilesStorage"
)


# CONFIGURAÇÕES COMPLEMENTARES
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# Por enquanto, os e-mails são exibidos no terminal, sem envio real.
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"


# AUTENTICAÇÃO E PERMISSÕES DA API
# TokenAuthentication será utilizado pelo painel React para autenticar o administrador.
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.TokenAuthentication",
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",
    ],
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
}


# DOCUMENTAÇÃO DA API
SPECTACULAR_SETTINGS = {
    "TITLE": "Central da Estampa API",
    "DESCRIPTION": "API para gerenciamento da Central da Estampa.",
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
}


# COMUNICAÇÃO ENTRE FRONTEND E BACKEND (CORS)
# Autoriza o React hospedado na Vercel a consumir a API Django.
FRONTEND_URL = os.getenv("FRONTEND_URL", "").strip().rstrip("/")

CORS_ALLOWED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in os.getenv("CORS_ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

if FRONTEND_URL and FRONTEND_URL not in CORS_ALLOWED_ORIGINS:
    CORS_ALLOWED_ORIGINS.append(FRONTEND_URL)

# Em desenvolvimento, permite qualquer origem. Em produção, restringe o acesso.
CORS_ALLOW_ALL_ORIGINS = DEBUG

# Também permite previews da Vercel que seguem o padrão do projeto.
CORS_ALLOWED_ORIGIN_REGEXES = [
    r"^https://central-da-estampa-.*\.vercel\.app$",
]

# Define origens confiáveis para requisições protegidas por CSRF.
CSRF_TRUSTED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in os.getenv("CSRF_TRUSTED_ORIGINS", "").split(",")
    if origin.strip()
]

if FRONTEND_URL and FRONTEND_URL not in CSRF_TRUSTED_ORIGINS:
    CSRF_TRUSTED_ORIGINS.append(FRONTEND_URL)


# SEGURANÇA ADICIONAL EM PRODUÇÃO
# Ativa redirecionamento HTTPS e proteção dos cookies e conexões.
if not DEBUG:
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = 31536000
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
        },
    },
    "loggers": {
        "django.request": {
            "handlers": ["console"],
            "level": "ERROR",
            "propagate": False,
        },
    },
}
