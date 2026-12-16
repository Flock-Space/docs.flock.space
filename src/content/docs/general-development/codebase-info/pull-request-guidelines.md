---
title: Diretrizes de Pull Request
description: Como preparar, enviar e revisar um pull request, e como escrever uma entrada de changelog.
---

Obrigado por contribuir com o Space Station 14. Ao enviar pull requests (PRs), siga estas diretrizes para facilitar a revisão e a mesclagem do seu pull request.

:::caution
Pull requests que não seguem estas diretrizes podem ser fechados a critério de um mantenedor.

No fim das contas, são os mantenedores que decidem qual conteúdo é mesclado no repositório upstream.
O seu pull request pode ser revertido ou fechado por qualquer motivo.
:::

### Antes de começar

- Se você não estiver familiarizado com o fluxo de trabalho do Git, leia o nosso [guia de Git](https://docs.spacestation14.com/en/general-development/setup/git-for-the-ss14-developer.html) e faça quantas perguntas precisar no canal #howdoicode.

- Tenha alguma familiaridade com [as convenções de C#](https://docs.microsoft.com/en-us/dotnet/csharp/) (se estiver trabalhando com C#) e com [as nossas próprias convenções](/general-development/codebase-info/conventions/). Procure ler como outras partes da base de código estão formatadas para ter uma ideia geral.

- Grandes funcionalidades novas e reformulações abrangentes de funcionalidades grandes já existentes (ou seja, antagonistas ou qualquer coisa que possa ser considerada um subdepartamento em si) devem primeiro ser [propostas e aceitas em abstrato](https://docs.spacestation14.com/en/general-development/feature-proposals.html) antes de você começar a trabalhar na implementação de fato.

- Não faça PRs gigantes contendo vários milhares de linhas de código. Em vez disso, divida-os em partes menores, especialmente para grandes funcionalidades novas como antagonistas ou modos de jogo. Implementá-las uma etapa de cada vez as torna muito mais fáceis de revisar. Por outro lado, se o seu PR for grande demais, é muito provável que ele não receba revisões nenhuma, porque revisar tudo de uma vez simplesmente não é viável ou levaria vários dias do tempo dos mantenedores. Se você quiser trabalhar em um projeto maior e não souber por onde começar, o melhor é conversar com um mantenedor antes.

- Leia a issue de [Congelamentos e Restrições](https://github.com/space-wizards/space-station-14/issues/8524) e certifique-se de que o seu PR não interfira com nada nem exija requisitos especiais.

- Se você está corrigindo um bug presente nos servidores ao vivo, ou tratando uma questão urgente de balanceamento nos servidores ao vivo, considere se a sua mudança deveria ser um hotfix.
  - Hotfixes devem ter como alvo o branch stable, então para isso você precisa criar o seu branch de trabalho a partir do stable, não do master.
  - Você ainda poderá abrir o seu PR no branch master, mesmo que tenha feito o fork a partir do stable, se mudar de ideia depois.
  - Esse branch de trabalho, porém, não mostrará nenhuma mudança não lançada que tenha sido mesclada no jogo desde o último lançamento. Você não verá se o seu código interfere ou entra em conflito com essas mudanças. Isso pode se tornar um problema caso o alvo do seu PR seja alterado para o branch master. Por esse motivo, mudanças de conteúdo ou de funcionalidade devem ser baseadas no branch master.

### Conteúdo

- **Faça PRs separados para mudanças de funcionalidade, correções de bugs e limpeza/refatorações.** Isso torna as mudanças mais fáceis de revisar, reduz conflitos e também facilita uma reversão se algo der errado.

    - Mudanças de funcionalidade e correções de bugs devem ficar em PRs próprios.
    - Limpezas e "refatorações", incluindo renomeação de variáveis e mudanças de indentação (por exemplo, por causa de namespaces com escopo de arquivo), devem ficar em PRs próprios.
    - **Refatorações devem ficar em um PR separado.** Isso inclui mudanças que afetam um número significativo de APIs públicas (campos, métodos, etc.) e que exigem alterações em vários sistemas. Elas devem ser feitas em um PR separado de qualquer mudança de conteúdo ou correção de bug.
    - Se você mover um arquivo para outra pasta e/ou namespace, coloque isso em um commit próprio quando possível, para facilitar saber o que mudou em um arquivo e o que foi apenas movido.
    - Mudanças de mapping devem receber um PR separado para cada mapa alterado. Isso inclui até mudanças menores.

- **Não faça várias mudanças não relacionadas em um único PR.** Por exemplo, não faça alterações avulsas extras em um PR, como mudar a resistência ao calor de um par de luvas junto com o seu PR que adiciona uma arma nova.

    - Tente dividir o seu PR em PRs menores onde fizer sentido. Isso torna a leitura significativamente mais fácil e pode levar a revisões mais rápidas. Também costuma ser mais fácil para você, pois assim você recebe feedback mais cedo e evita perder tempo fazendo mudanças que precisarão ser refeitas.

- **Comece cada PR com um resumo curto do que o seu PR faz, em termos simples e, se for um PR de jogabilidade, aponte para documentos de design quando aplicável.** Conseguir ver rapidamente o que o seu PR pretende fazer e como ele se relaciona com documentos de design estabelecidos agiliza a triagem e a revisão. Ao enviar uma mudança pequena, ou quando não houver nenhum documento de design aplicável, o design pode ser descrito diretamente na descrição do PR.

### Testes

- **Teste todas as suas mudanças no jogo.** Todas as correções de bugs e funcionalidades devem ser testadas no jogo. Você também deve testar outras funcionalidades que possam ser afetadas indiretamente pelas suas mudanças.

    - Pelo motivo acima, **não use o editor web do GitHub para fazer PRs.** Edições feitas pela web podem ser fechadas a critério de um mantenedor. O envio repetido de PRs feitos pelo editor web pode resultar em banimento do repositório.

- **Forneça capturas de tela ou vídeos** que demonstrem os testes realizados. Isso também facilita escrever relatórios de progresso.

### Antes de enviar

- Decida/confirme se a sua mudança é um **hotfix** urgente.
    - Hotfixes não esperam o próximo lançamento quinzenal depois de mesclados.
    - Bugs que afetam o servidor ao vivo ou mudanças urgentes de balanceamento podem ser considerados hotfix.
    - Apenas mudanças **baseadas no branch stable** podem se tornar um hotfix.
    - Ao abrir um PR no GitHub, você pode selecionar qual branch ele terá como alvo, e o branch master vem sempre selecionado por padrão. Para um hotfix você deve selecionar o branch stable manualmente.
    - Se estiver em dúvida se a sua mudança deve ser um hotfix, abra o PR com alvo no branch master. Depois, pergunte no PR se ele pode se tornar um hotfix.

- Decida se você está abrindo o PR como **rascunho (draft)**.
    - PRs em rascunho só são permitidos se uma parte do PR precisar de revisão e/ou aprovação para que outros segmentos do mesmo PR possam ser concluídos.
    - PRs em rascunho não devem ser abertos se o PR estiver simplesmente incompleto e não estiver pronto para ser revisado.
    - O descumprimento disso pode resultar no fechamento do seu PR.

- **Revise o seu diff** usando a aba de visualização de código no GitHub.

    - Verifique se há mudanças que você não pretendia enviar.
    - Verifique se há espaços em branco acidentais ou mudanças de fim de linha.

#### Preenchendo o modelo de PR
Você deve preencher o Modelo de Pull Request ao enviar o seu pull request para o GitHub.

1. A seção _About_ deve explicar apenas o que o PR faz.
2. A seção _Why/Balance_ deve justificar as mudanças do seu PR.
   1. Correções de bugs pequenas não precisam de uma justificativa longa.
   2. Se o pull request for focado em balanceamento, a justificativa deve explicar adequadamente **por que** a mudança é necessária.
   3. Justificativas que apenas explicam o que o pull request *faz* ou os *efeitos* das mudanças não são aceitáveis.
   4. Grandes adições de conteúdo devem estar alinhadas com os princípios centrais de design. Adições de conteúdo suficientemente grandes podem exigir um documento de design detalhando o propósito mais amplo das mudanças e como elas se encaixam no jogo atual.
3. A seção _Test Plan_ deve explicar como testar as mudanças.
    1. Descreva como você testou as mudanças. Considere como outra pessoa olhando para este pull request pode verificar se ele funciona como pretendido.
    2. Se você estiver corrigindo um bug, é aconselhável compartilhar os passos para reproduzi-lo, como estava quebrado antes e como fica corrigido com o seu pull request.
4. A seção _Technical Details_ deve dar uma visão geral de alto nível das mudanças.
    1. Isso é mais importante em correções de bugs ou grandes refatorações. Fornecer uma visão geral das suas mudanças e das decisões técnicas que você tomou nos ajuda a revisar as mudanças; caso contrário, temos que descobrir por conta própria por que a mudança foi feita, o que aumenta drasticamente o tempo de resposta.
5. O PR deve ter _mídia_ quando aplicável.
    1. Mudanças que envolvem visuais, mecânicas ou correções de bugs devem ter mídia anexada para demonstrar as mudanças aos mantenedores e à comunidade.
    2. Se não houver mídia, fica questionável se você testou a sua correção.
    3. Mídia geralmente não é necessária quando a correção é intuitivamente óbvia ao ler as mudanças no código (por exemplo, lógica booleana invertida).
6. A seção _Breaking Changes_ deve ser preenchida quando aplicável.
    1. Mudanças disruptivas ocorrem quando o seguinte é alterado:
        1. Uma API pública foi modificada. Isso inclui mudanças no nome de datafields do YAML.
        2. Código foi movido para outro namespace, ou um namespace foi alterado.
        3. IDs de protótipo foram alterados ou removidos (mesmo que os IDs tenham sido migrados).
    2. Mudanças disruptivas _devem_ incluir orientações úteis sobre como corrigi-las se forem complicadas. Redirecionamentos simples como "Use o namespace `x`", "Use `Entity<T>` em vez disso", "use os helpers de `RefactoredSystem` em vez disso" também são bem-vindos.
7. A seção _Changelog_ deve ser preenchida quando aplicável.
   1. Veja a seção de Changelog no final deste documento para mais informações sobre como preencher um changelog.

### Depois de enviar

Você pode fazer mudanças no seu PR depois de enviá-lo, por exemplo, se fizer melhorias ou corrigir bugs que descobrir depois do envio.

- **Não faça force push no seu branch** depois de receber uma revisão, a menos que um mantenedor solicite. Fazer isso faz com que todas as revisões apareçam como 'outdated', mesmo que ainda não tenham sido tratadas.

## Revisões

As revisões são uma parte importante do processo de pull request. Elas nos ajudam a obter feedback da comunidade e a manter um código de alta qualidade na base de código. Como os mantenedores são voluntários, pedimos paciência. O processo de revisão de mudanças grandes pode levar vários meses.

Agradecemos e consideramos todo o feedback dos jogadores. Porém, são os mantenedores que têm a palavra final sobre quais mudanças são mescladas no repositório. Tenha em mente que, mesmo que um PR seja mesclado, ele pode ser revertido como parte da próxima reunião de mantenedores e pode não chegar ao próximo lançamento estável. Veja o nosso [modelo de lançamento](https://docs.spacestation14.com/en/general-development/codebase-info/releases.html) para mais detalhes.

### Conseguindo revisões

- Qualquer pessoa é bem-vinda para revisar PRs. Revisões de outros contribuidores podem ser tão valiosas quanto revisões de mantenedores e muitas vezes fazem com que os PRs sejam mesclados mais rápido, além de ajudar a aliviar a carga de trabalho dos mantenedores. Se você está esperando uma revisão, pode ser uma boa ideia encontrar outro contribuidor em situação semelhante para que vocês revisem os PRs um do outro. Ler os PRs de outras pessoas e pensar criticamente sobre como você teria escrito o código também pode ser uma ferramenta útil de aprendizado.

- Os mantenedores revisam periodicamente os PRs abertos.

- Se estiver demorando vários dias para receber uma revisão inicial, é apropriado pedir uma revisão no canal #pr-review-request.

### Tratando revisões

- Ao tratar revisões, clique em 'Resolve conversation' no GitHub depois que o seu código revisado for enviado.

- Se você tiver dúvidas sobre revisões enviadas no seu PR (ou dúvidas sobre código em geral, é claro), fique à vontade para pedir esclarecimentos no GitHub ou no Discord ao revisor, ou no canal #howdoicode.

## Changelog
As entradas de changelog ajudam a informar os jogadores sobre novas funcionalidades ou mudanças em funcionalidades existentes.

### Modelo de changelog
O modelo de PR do GitHub contém o seguinte changelog, que você pode usar para formatar a sua entrada de changelog para que ela seja atualizada automaticamente no jogo:

```text
:cl:
- add: Adicionou diversão!
- remove: Removeu diversão!
- tweak: Alterou diversão!
- fix: Corrigiu diversão!
```

Por padrão, as mudanças são creditadas ao seu nome de usuário do GitHub. Se você quiser que o seu nome apareça de forma diferente no jogo, adicione uma string na mesma linha que `:cl:` com o nome que você gostaria de usar.

Cada entrada é `add`, `remove`, `tweak` ou `fix`. Pode haver várias entradas em cada categoria. Elas definem o ícone do changelog e não aparecem no texto do changelog.

Os mantenedores podem, a seu critério, adicionar, modificar ou remover uma entrada de changelog sugerida por você.

#### Categorias de changelog
Por padrão, todos os changelogs são colocados no changelog principal.
Contudo, você pode colocá-los em outras categorias prefixando as suas listas com nomes de categoria.

Essas categorias servem para reduzir a poluição no changelog principal e ajudar os jogadores a encontrar informações relevantes.
Afinal, mudanças nas ferramentas de administração não são relevantes para o jogador médio.

Nota: As categorias não diferenciam maiúsculas de minúsculas,
mas se não estiverem em ordem alfabética terminando com dois-pontos, o parser falhará ao analisar a categoria e voltará a colocar os changelogs na categoria anterior ou na categoria do changelog principal.

##### Changelog de mapas
Colocar `MAPS:` no changelog colocará todos os changelogs abaixo dele na categoria de changelog de mapas em vez da categoria do changelog principal.

```text
:cl:
MAPS:
- add: Adicionou diversão!
- remove: Removeu diversão!
- tweak: Alterou diversão!
- fix: Corrigiu diversão!
```

Ao escrever changelogs de mapping, sempre prefixe as suas mudanças com a estação que você está modificando.
Por exemplo:

```text
:cl:
MAPS:
- add: Na Meta, uma nova arena de laser tag foi adicionada aos maints do nordeste.
- remove: Na Bagel, o terminal de cartões de ID do posto de segurança da evacuação foi removido.
- tweak: Na Box, o núcleo da IA foi movido para o centro da estação, embaixo da Ponte.
- fix: Na Fland, o conjunto de SMES foi religado para carregar corretamente.
```

Se você estiver modificando várias estações em um PR (uma migração que remove um protótipo),
você deve prefixar as suas mudanças com "on many stations" (em muitas estações).

Você também pode usar "on all stations" (em todas as estações) se a mudança se aplicar a todas as estações.

Observe que PRs que modificam muitas estações geralmente devem ser evitados e divididos em vários PRs.

Por exemplo:
```text
:cl:
MAPS:
- remove: Em muitas estações, o gerador de anomalias foi removido.
- remove: Em todas as estações, o terminal de controle do ônibus de carga foi removido.
```

Changelogs para adicionar ou remover uma estação podem ser feitos de forma bem mais livre:
```text
:cl:
MAPS:
- add: Adicionada uma nova estação, RA-12 Spire, uma estação de população média focada em engenharia e centrada em tesla.
- add: Adicionada uma nova estação, Gate, uma estação fraturada de população alta.
- remove: A estação Core foi removida.
```

##### Changelog de administração

Colocar `ADMIN:` no changelog colocará todos os changelogs abaixo dele na categoria de changelog de administração em vez da categoria do changelog principal.

```text
:cl:
ADMIN:
- add: Adicionou diversão!
- remove: Removeu diversão!
- tweak: Alterou diversão!
- fix: Corrigiu diversão!
```
ou
```text
:cl:
- add: Adicionou diversão!
- remove: Removeu diversão!
- tweak: Alterou diversão!
- fix: Corrigiu diversão!
ADMIN:
- add: Adicionou diversão!
- remove: Removeu diversão!
- tweak: Alterou diversão!
- fix: Corrigiu diversão!
```

### Escrevendo um changelog eficaz
O changelog é para que os *jogadores* fiquem sabendo de novas funcionalidades e mudanças que possam afetar como eles jogam o jogo. Ele *não* é feito para mantenedores, administradores ou operadores de servidor (essas informações devem ficar na descrição do PR).

Ao escrever as suas entradas de changelog, siga estas diretrizes:

1. **As entradas de log devem ser frases completas e gramaticalmente corretas.** Elas devem começar com letra maiúscula e terminar com ponto final.

   - Não tão bom: "corrigido projéteis refletidos causando dano de stamina". Esta frase não começa com letra maiúscula nem termina com ponto final.

   - Não tão bom: "Ataques amplos não custam mais stamina, causam dano de arma." Oração solta depois da vírgula.

   - Não tão bom: "Agora existe mais estruturas que podem ser feitas de teia". Falta o ponto final e, como "mais estruturas" está no plural, a concordância correta é "existem". Mas a frase inteira poderia ser reescrita na voz ativa, por exemplo: "Mais estruturas agora podem ser feitas de teia".

   - Não tão bom: "Um artesanato de pano composto de seda." Esta não é uma frase completa.

2. **Registre apenas mudanças com impacto significativo no jogo.** Isso pode incluir novas funcionalidades, mudanças ou ajustes em funcionalidades existentes que afetam o balanceamento. Mudanças menores na aparência e nas descrições de objetos normalmente *não* afetam como você jogaria o jogo. Entradas de changelog para grandes atualizações de sprites são apropriadas.

   - Bom: "O servidor de P&D pode ser desmontado. Cuidado: isso reseta toda a tecnologia desbloqueada, os pontos e a disciplina atual." Sem a entrada de changelog, os jogadores podem não saber que os servidores de P&D agora podem ser desmontados. Ela também os avisa o suficiente sobre a perda de tecnologia para que não sejam pegos de surpresa.

   - Não tão bom: "Ajustados os sprites da picareta na mão e adicionados sprites para picaretas empunhadas." Você veria as mudanças quando decidisse empunhar uma picareta. Saber que as picaretas parecem diferentes não mudaria a sua estratégia de traidor.

   - Não tão bom: "Mudou o sprite do piso de metal para ser um pouco menos azul." Mesmo motivo acima.

3. **Use o presente e a voz ativa.**

   - Não tão bom: "O mecha HAMTR foi adicionado."
   - Bom: "O roboticista agora pode construir o mecha HAMTR." Reescrever a frase na voz ativa resultou em uma frase mais atraente e incluiu mais detalhes relevantes.

   - Não tão bom: "Adicionadas tigelas de doces para filas de espera." Quem está adicionando?
   - Bom: "Tigelas de doces agora podem ser encontradas perto das filas de espera." O sujeito agora é "tigelas de doces". Cada frase tem sujeito e verbo.

4. **Seja conciso e evite mudanças prolixas e "IC" (em personagem).** Os jogadores devem conseguir entender a essência das mudanças passando os olhos pelo changelog. Mudanças "IC" são mais difíceis de ler e de entender o que mudou. Faça mudanças concisas e diretas. Se precisarem de mais informações, podem consultar o guia do jogo. Evite repetir várias mudanças relacionadas em linhas diferentes. Se várias armas de segurança foram rebalanceadas, apenas diga isso para informar os jogadores.

   - Não tão bom: "A Central distribuiu uma nova subversão dos aceleradores de partículas padrão. Nada empolgante, mas trouxeram de volta o layout de fiação antigo. Aparentemente algumas das versões mais novas estavam com problemas de firmware e era mais confiável. Fique de olho nisso enquanto estiver funcionando, combinado? Não queremos um estagiário desativando as travas de segurança e fritando o próprio rosto." Você entendeu o que mudou? Até o autor acha a mudança "nada empolgante".

   - Não tão bom: "Por causa de cortes de orçamento, o revólver do detetive foi substituído por algo mais apropriado." O que é mais apropriado?
   - Bom: "O revólver do detetive agora contém balas de festim em vez de munição letal."

   - Não tão bom: "O Sindicato mexeu no preço das suas ações e se livrou de alguns fones de ouvido velhos e empoeirados." Não fica claro o que mudou nem o que isso tem a ver com "preço das ações" e "fones velhos e empoeirados".
   - Bom: "O fone de ouvido do sindicato foi removido do uplink." Explica claramente o que foi mudado.

   - Não tão bom: "Devido aos cortes de orçamento da Nanotrasen, canetas espaciais não são mais fornecidas na estação."
   - Bom: "Canetas espaciais não estão mais disponíveis."

5. **Evite jargão técnico.**

   - Não tão bom: "Corrigido micro-ondas usando 5 segundos por padrão quando a ui dizia instantâneo." O que é uma *ui*? Poderia ser melhorado usando a abreviação aceita, "UI". À parte: instantâneo agora é realmente instantâneo, ou só usa 5 segundos por padrão?

6. **Defina o tom apropriado.**

   - Não tão bom: "Dá para acreditar? O re-rework dos aracnídeos acabou de sair! Confira o PR para mais detalhes"

   - Não tão bom: "Arachnids have new sprites for being creampied." *creampied* tem outro significado infeliz que compromete o tom profissional de uma entrada de changelog.
