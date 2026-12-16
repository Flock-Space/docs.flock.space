---
title: Organização da Base de Código
description: Como os projetos, as pastas de código de jogo e os recursos estão organizados na base de código.
---

## Projetos

O SS14 e o RobustToolbox são divididos em vários projetos diferentes. Os principais com que você vai se preocupar são os projetos `Client`, `Shared` e `Server`. Outros projetos servem para coisas menores, como testes de integração, benchmarks ou código específico de banco de dados.

`Client`, `Shared` e `Server` são empacotados cada um em 'assemblies' diferentes, que é basicamente o jeito .NET de chamar executáveis ou bibliotecas compartilhadas.

O projeto `Client`, tanto no Robust quanto no SS14, contém código específico do cliente, como UI. Esse assembly é enviado apenas ao cliente, a pessoa que está de fato jogando.

O projeto `Server` contém código específico do servidor com o qual nenhum cliente específico deveria conseguir interagir, como atmosfera ou botânica. Esse assembly fica apenas no servidor de jogo.

O projeto `Shared` contém código compartilhado que pode ser usado pelo cliente ou pelo servidor. Esse assembly não é executável e depende de o cliente ou o servidor chamar funções nele ou usar classes de dados localizadas nele. O propósito do Shared é permitir a predição de rede (em que o cliente e o servidor executam o mesmo código, para deixar as coisas mais fluidas), bem como especificar classes de dados compartilhadas, como mensagens de rede, para que o cliente e o servidor possam se comunicar de forma eficaz.

Código compartilhado só pode acessar outro código compartilhado, nunca código de cliente ou de servidor. Porém, código de cliente e de servidor sempre pode acessar código compartilhado.

## Código de jogo

No SS13, todo o código de jogo ficava jogado aleatoriamente sob `code/` e, em vez de ser agrupado por relevância para os sistemas, era agrupado por coisas abstratas, como se o arquivo é uma lista de constantes ou se pertence a um subsistema de controlador mestre. No SS14, primeiro delimitamos por qual sistema de jogo estamos trabalhando (atmos/botany/buckling, etc.) e depois pelas classes necessárias para ele, o que é muito mais fácil para qualquer pessoa que esteja tentando trabalhar dentro de um único sistema.

`Content.Client`, `Content.Shared` e `Content.Server` seguem todos essa organização. Os equivalentes no RobustToolbox não seguem atualmente, mas seguirão no futuro.

- Todo código de jogo será organizado em pastas diretamente sob Content.Client/Shared/Server etc.
- As pastas de código de jogo são divididas em Components, EntitySystems, Visualizers, UI, Prototypes, etc.
- Se houver apenas um arquivo em uma pasta, ela não precisa existir (a menos que o arquivo ficasse diretamente no diretório raiz do projeto, o que é indesejável).
- Não use pastas 'misc'; pastas misc são um inferno para a organização e é completamente arbitrário o que entra nelas e o que não entra. Você pode encapsular sistemas de jogo menores dentro de sistemas maiores se isso fizer sentido de forma inequívoca (Atmos -> Piping), mas não jogue todos os sistemas de jogo menores em uma pasta misc.

Espera-se que essa estrutura fique bem clara depois de trabalhar com ela ou de ver exemplos.

Um exemplo real, em `Content.Server` no commit `da11cbd8e6bef3373ec1f570df7d7b9155a3890f`

![Uma captura de tela da árvore de pastas do Content.Server](../../../../assets/codebase-server-example.png)

- Atmos é um sistema de jogo bem grande. Tem muitas pastas e muitos arquivos que não precisam ficar nessas pastas.
- Botany é um sistema de jogo menor. Porém, tem apenas uma pasta para Components, já que é só isso que existe de fato lá.
- ItemCabinets é um sistema de jogo muito pequeno. Tem apenas um componente e um EntitySystem e, portanto, não precisa de uma pasta para cada um.

## Recursos

A pasta de recursos é outra área em que esperamos melhorar em relação à estrutura de organização das bases de código do SS13.

### Protótipos de entidade

Novas pastas geralmente só devem ser criadas para um novo tipo pai. Se você encontrar algo que possa ser extraído para um protótipo pai, ele deve ficar em sua própria pasta.

Protótipos pai devem ficar em `base.yml` nessa pasta, enquanto os outros protótipos vão em um arquivo diferente.

Não é em todo lugar que a organização é assim; porém, a pasta `Structures` é.

Isso foi escolhido para fazer com que a estrutura de diretórios espelhe a árvore de herança de protótipos, tornando óbvio onde colocar novos protótipos e sendo razoavelmente inequívoco na hora de escolher onde criar novas pastas.
