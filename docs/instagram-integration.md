# Publicação recente do Instagram

A home exibe a última publicação do perfil profissional da Xavier quando a integração está ativa. Se a API estiver indisponível ou a mídia não puder ser carregada, o cartão é ocultado e os links sociais continuam acessíveis.

## Configuração

1. Criar ou usar um aplicativo Meta com **Instagram API with Instagram Login** e autorizar o perfil profissional `@xavierindustrial` para leitura básica (`instagram_business_basic`).
2. Obter um token de acesso de usuário do Instagram associado a esse perfil. Usar a modalidade de longa duração e verificar a validade antes de configurar.
3. Cadastrar `INSTAGRAM_ACCESS_TOKEN` como variável **sensível/criptografada** no projeto Vercel, nos ambientes de produção e prévia desejados. Nunca adicionar o token ao repositório, HTML ou JavaScript do navegador.
4. Fazer um novo deploy e acessar `/api/instagram-latest`; a rota deve devolver apenas imagem, texto abreviado, URL e data da publicação. Conferir a seção na home em desktop e celular.

O cartão usa a API Graph em `graph.instagram.com/v27.0/me/media` com cache público de 30 minutos. Trocar ou renovar o token antes de expirar e verificar se as permissões continuam concedidas. A configuração da conta não é realizada no código-fonte.
