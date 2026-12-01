# Publicação recente do Instagram

A home exibe a última publicação do perfil profissional da Xavier quando a integração está ativa. Se a API estiver indisponível ou a mídia não puder ser carregada, o cartão é ocultado e os links sociais continuam acessíveis.

## Configuração Meta

O aplicativo Meta de ID `1806572217080304` pertence ao portfólio Xavier Industrial. A configuração **Leitura Instagram Xavier** (ID `1670015217990079`) usa login unificado, exige apenas a conta do Instagram como ativo e solicita somente `instagram_basic`. O perfil a vincular é `@xavierindustrial`. Não selecionar contas de anúncios, permissões de escrita, comentários ou mensagens.

1. Atribuir a função de Testador do Instagram à conta profissional `@xavierindustrial` e aceitar a solicitação na própria conta, se a Meta exigir.
2. Gerar token de usuário do sistema com a configuração restrita e obter o ID numérico da conta do Instagram selecionada. Confirmar a conta e o escopo antes de conceder o acesso.
3. Cadastrar `INSTAGRAM_ACCESS_TOKEN` e `INSTAGRAM_ACCOUNT_ID` como variáveis **sensíveis/criptografadas** no projeto Vercel, nos ambientes desejados. Nunca adicionar o token ao repositório, HTML ou JavaScript do navegador.
4. Fazer novo deploy e acessar `/api/instagram-latest`; conferir o cartão com uma publicação real na home em desktop e celular.

A função consulta `graph.facebook.com/v27.0/{INSTAGRAM_ACCOUNT_ID}/media` com cache público de 30 minutos. Tokens de usuário do sistema podem ser revogados mesmo quando configurados sem data de expiração; monitorar o funcionamento da rota e substituir o segredo se necessário.
