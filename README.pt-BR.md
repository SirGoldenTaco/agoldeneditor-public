<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenEditor

Um editor de vídeo com uma linha do tempo e uma fila de exportação. Para Windows e Linux.

- **Editar:** adicione vídeos, imagens e sons (ou arraste-os), coloque-os em linhas na linha do tempo, divida, corte, mova,
  desvaneça, altere o tamanho, posição, cor e velocidade de um clipe, adicione títulos e fundos coloridos, grave uma narração,
  e Desfaça / Refaça tudo. Os projetos são salvos como arquivos `.agedit` onde você escolher.
- **Exportar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, ou apenas som (MP3, WAV, FLAC), no tamanho, taxa de
  quadros e qualidade que você selecionar, ou até um tamanho de arquivo. As exportações vão para uma fila e são feitas em seu computador por
  **ffmpeg** (veja abaixo: o aplicativo ajuda você a obtê-lo; ele usa o codificador de vídeo da sua placa de vídeo quando houver um).
- **✨ Descreva uma edição** (opcional, desativado): com sua própria chave de API Claude (Configurações → Claude), escreva o que você quer
  ("corte de 0:10 para 0:15", "desvaneça a música no final") e Claude faz as edições; um Desfazer as remove todas. Apenas o
  layout da linha do tempo é enviado (nomes dos clipes, geralmente os nomes dos arquivos, horários e configurações), nunca seu vídeo ou som. Você paga à Anthropic por isso.
- **A IA permanece fora de vista até que você queira.** Configurações → **Mostrar recursos de IA** começa desativado: até que você o ative, nada sobre IA aparece em nenhum lugar no aplicativo, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Nada é ligado inicialmente.** Cada interruptor em Configurações começa desativado (encaixe, rascunhos, cópias de visualização, clipes
  de imagens e formas de som na linha do tempo, lembrando projetos recentes e os outros): ligue o que você quiser.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a
qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Editar</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Configurações (tudo desativado)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do app criada a partir deste código (o pequeno rótulo *Web* ao lado do nome indica o modo de visualização em que foram tiradas). Os caminhos mostrados são fictícios (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir o app (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## Install

Baixe o arquivo mais recente em [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (não requer instalação).
- **Linux:** `aGoldenEditor.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

O app verifica se há atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou a cada vez que ele é aberto se você ativar essa opção. Uma nova versão encontrada é instalada somente quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado por padrão).

O .exe e o AppImage são executados de qualquer pasta que você os coloque, e você pode movê-los a qualquer momento: o que o app armazena está em sua própria pasta (veja [Where it keeps things](#where-it-keeps-things)), nunca ao lado dele.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Seus vídeos,
fotos e sons nunca saem do seu computador.

- **Verificar atualizações** (quando você pressiona, ou cada vez que ele abre se você ativar): solicita a página de
  Releases deste repositório para a versão mais recente.
- **✨ Descrever uma edição** (somente se você ativar, adicionar sua chave e pressionar Fazer): suas palavras e o layout da linha do tempo
  (nomes dos clipes, geralmente os nomes dos arquivos, horários e configurações) são enviados para a API da Anthropic com sua chave.
- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos aGolden públicos, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (suas configurações, a lista de projetos recentes se você ativar, cópias de visualização, o rascunho do projeto aberto, o volume de visualização, sua chave de API do Claude se você adicionar uma), `Files` (suas exportações e dublagens (`Files\Recordings`), a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenEditor`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave de API do Claude) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  gerenciador de chaves do sistema (sem um gerenciador de chaves: apenas enquanto o app estiver em execução, então você a insere novamente na próxima vez).
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.

**Settings → Alterar…** escolhe outra pasta; **Usar o padrão** retorna. Quando você a altera, o app pergunta se deve mover o que já está salvo: apenas as exportações que ele fez lá (sua lista de exportações) se movem; qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Settings → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que é escrito no seu computador

Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online.

- seus projetos (`.agedit`) onde você os salva, e exportações em C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; ou a pasta que você escolhe em Export);
- dublagens que você grava, em C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- em sua pasta `Settings`: suas configurações, onde o ffmpeg está se você o escolheu com Escolher um arquivo…, a lista de projetos recentes (somente se você ativar **Lembrar meus projetos recentes**; ✕ remove um), cópias de visualização mais leves de vídeos que não podem ser reproduzidos como estão (somente se você ativar isso), e um rascunho do projeto aberto (a cada 20 segundos somente se você ativar isso, ou quando você escolher Salvar como rascunho antes de fechar).

## ffmpeg

O app usa o **ffmpeg** para adicionar seus vídeos, imagens e sons, cópias de visualização e todas as exportações, mas não o inclui: você o obtém por conta própria, de seus criadores, sob sua própria
licença (GNU GPL).

- **Windows:** **Configurações → Ferramentas → Obter**. Somente quando você pressionar este botão, e após indicar o arquivo, o tamanho e a origem, ele baixa a versão mais recente e estável do ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; essa página mostra como cada versão é feita e de quais fontes), verifica se corresponde ao SHA-256 fornecido pelo GitHub para esse arquivo e extrai `ffmpeg.exe` e `ffprobe.exe` (com a licença da versão) para a própria
  pasta do app. Nada é instalado no Windows. A extração usa o `tar.exe` do próprio Windows (em `System32`); se falhar, o `Expand-Archive` do Windows PowerShell é tentado. Ambos fazem parte do Windows, são executados ocultamente e nada mais é enviado pela
  internet. Se nenhum funcionar, a mensagem informa o que cada um respondeu e onde o arquivo baixado foi salvo, para que você
  possa extraí-lo manualmente e usar **Escolher um arquivo…** (essa mensagem está em inglês apenas por enquanto).
- O ffmpeg obtido em **Obter** é mantido em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros apps aGolden usam a mesma pasta, então o ffmpeg que você obteve em um deles é encontrado pelos outros: obtenha-o apenas uma vez. Ele é procurado primeiro, depois o arquivo que você escolheu, as pastas de instalação usuais e o PATH.
- **Já tem o ffmpeg?** O app também o encontra nas pastas de instalação usuais, nas pastas do winget, Chocolatey e
  Scoop, e no seu PATH. Ou pressione **Escolher um arquivo…** (Configurações → Ferramentas) para apontar para sua cópia (lembrado apenas neste dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas de outros apps.
- **Linux:** instale-o com o gerenciador de pacotes do seu sistema (por exemplo, `sudo apt install ffmpeg`).

Até que o ffmpeg esteja presente, o app informa isso (adicionar arquivos e exportar precisam dele).

## Pop-ups e janelas de comando

Toda pergunta e mensagem é um pop-up próprio do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do app avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app fechar).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, um pop-up avisa e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (mostrada quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar ela e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhum outro pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula à construção exata.
- **Declarações assinadas:** o GitHub assina um registro de qual construção gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem suas configurações, a lista de projetos recentes, o rascunho do projeto e sua chave de API Claude (seus arquivos de projeto permanecem onde você os salvou). **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e ao iniciar com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Exportações e locuções permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu permanece sempre. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja do sistema) e exclua `aGoldenEditor.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenEditor`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro. As ferramentas que você obteve com *Obtenha-o* estão em `%LOCALAPPDATA%\aGolden tools` (outros apps aGolden também as usam: exclua-a apenas se nenhum precisar delas).

**Linux:** Feche-o (também da bandeja do sistema) e exclua `aGoldenEditor.AppImage`, então `~/aGolden/aGoldenEditor`. Se você ativou *Iniciar quando eu fizer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu gerenciador de chaves do sistema permanece lá até que você a remova
com o app gerenciador de chaves da sua área de trabalho. As ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). As ferramentas gratuitas que ele usa têm suas próprias licenças (veja acima). Um projeto hobby, fornecido como está, sem garantia.
