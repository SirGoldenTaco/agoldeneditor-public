<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Um editor de vídeo com uma linha do tempo e uma fila de exportação. Para Windows e Linux.

- **O vídeo em primeiro lugar:** em um computador, o vídeo ocupa toda a tela com seus botões sobrepostos, suas mídias ficam em uma única faixa de filme abaixo (com uma caixa de pesquisa), e depois a linha do tempo; as configurações de um clipe (ou do projeto) abrem sobre o vídeo. Uma janela estreita mantém a página empilhada.
- **Editar:** adicione vídeos, imagens e som (ou arraste-os para dentro), coloque-os em linhas na linha do tempo, divida, recorte, mova, aplique fade, altere o tamanho, posição, cor e velocidade de um clipe, adicione títulos e fundos coloridos, grave um narração e use Desfazer / Refazer para tudo. Os projetos são salvos como arquivos `.agedit` onde você escolher.
- **Transições e efeitos:** Dissolve, Dip to black, Slide in from the right ou Slide in from the left; **Blur an area** (um rosto, um nome, uma placa), **Green screen** e **Backwards** para clipes curtos. A pré-visualização e a exportação fazem a mesma coisa.
- **Recortar** (ao lado de Dividir, ou **R**): desenhe a parte da imagem que fica ou escolha um formato. Essa parte também pode se mover durante o clipe, de um ponto inicial a um final, para seguir alguém.
- **Vários projetos ao mesmo tempo**, cada um em sua própria aba na barra superior (**Ctrl+T** abre uma, até doze), com seu próprio Desfazer e sua prévia. Todas as exportações usam uma só fila.
- **Som:** o volume pode variar ao longo de um clipe; **Under other sound** reduz um clipe de som em 6, 12 ou 18 dB enquanto outra linha tem som; **Remove silences** mostra o que seria removido (em vermelho), com três configurações para testar, antes de qualquer alteração.
- **Exportar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF ou apenas som (MP3, WAV, FLAC), no tamanho, taxa de quadros e qualidade que você escolher, ou reduzindo até um tamanho de arquivo específico. **Presets** (YouTube 1080p e 4K, Discord 10 MB, Small file, GIF, Sound only, Master e os seus próprios), um quadro do seu vídeo e uma estimativa de quão grande o arquivo será. As exportações entram em uma fila e são processadas no seu computador pelo **ffmpeg** (veja abaixo: o aplicativo ajuda você a obtê-lo; ele usa o codificador de vídeo da sua placa gráfica quando disponível). Uma linha do tempo com muitos clipes para uma única exportação: o aplicativo indica para exportá-la em partes usando In e Out.
- **✨ Descrever uma edição** (opcional, desligado: Configurações → AI/Internet começa em Off): escreva o que você quer ("cortar de 0:10 a 0:15", "aplicar fade out na música no final") e a IA que você escolheu faz as edições; um único Desfazer reverte tudo. Apenas o layout da linha do tempo é enviado (nomes dos clipes, geralmente os nomes dos arquivos, tempos e configurações), nunca seu vídeo ou som. Quem responde é sua escolha: **Claude** (sua própria chave, `api.anthropic.com`), **OpenRouter** (sua própria chave, `openrouter.ai`; modelos gratuitos são executados por provedores que podem reter o que você envia, e o cartão informa isso), **Other service** (qualquer endereço e chave compatíveis com OpenAI que você digitar) ou **On this PC** (Ollama em `127.0.0.1:11434`: nada sai do seu computador). Marque vários e cada ✨ perguntará qual deles responderá desta vez.
- **AI começa em Off e Internet começa desligada.** Até que você escolha uma IA em Configurações → AI/Internet, nenhuma barra ✨ aparece em lugar nenhum do aplicativo e nada é enviado para uma IA. Enquanto **Internet** está desligado, nada no aplicativo vai online, exceto verificações de atualização (com seus próprios interruptores).
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Cópias das configurações deste aplicativo nos locais que você escolher: uma pasta (pastas do OneDrive, Google Drive e Dropbox também funcionam), uma chave USB ou WebDAV / Nextcloud (um endereço que você digita, apenas enquanto Internet está ligado). Suas chaves entram em uma cópia apenas quando você a trava com uma senha (AES-256-GCM). **Compare** mostra o que uma cópia alteraria e **Bring back** restaura-a.
- **Configurações → Logs:** o aplicativo mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB); nada é enviado. **Export my logs** salva uma cópia com seu nome de usuário, o nome deste computador, sua pasta inicial, e com e-mails e endereços de internet e chaves removidos, e mostra-a antes de você salvá-la.
- **O mesmo visual dos outros aplicativos aGolden:** as abas na linha superior, Configurações à direita. Em uma janela larga, Configurações é um painel: cada grupo é um cartão em 2 ou 3 colunas, uma pesquisa no topo (ela também encontra correspondências próximas), Updates e a Danger zone na parte inferior. Texto grande (150%, 200%) conta como uma janela mais estreita, e em uma tela de toque você desliza para a esquerda ou para a direita para mudar de aba.
- **Nada é ativado no início.** Cada interruptor em Configurações começa desligado (snapping, rascunhos, cópias de pré-visualização, imagens de clipes e formas de som na linha do tempo, lembrar projetos recentes, Backup e os outros): ative o que você quiser.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, onde cada idioma é escrito em seu próprio nome. Todo o texto está dentro do próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Editar"></a><br><b>Editar</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Configurações (tudo desligado)"></a><br><b>Configurações (tudo desligado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Recortar"></a><br><b>Recortar</b></td></tr>
</table>

<sub>As capturas de tela mostram a própria interface do aplicativo, criada a partir deste código (o pequeno rótulo *Web* ao lado do nome é o modo de pré-visualização em que foram capturadas). Os caminhos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Start setup** percorre todas as configurações: um caminho de etapas pelas quais você pode pular, com as configurações de cada etapa em cartões grandes mostrando o que você alterou e **Desfazer**, Voltar e Avançar sempre visíveis. Nada muda a menos que você mude; **Pular o Start setup** deixa tudo como está, e Configurações → Start setup → **Executar o Start setup novamente** mostra novamente. Se outro aplicativo aGolden neste computador tiver salvo suas escolhas, o setup pode trazer seu tema, idioma, barra aGoldenHub e alternadores de Janela (desativados inicialmente; apenas as pastas próprias desses aplicativos neste computador são lidas). **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## Instalação

Baixe o arquivo mais recente de [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (nada para instalar).
- **Linux:** `aGoldenEditor.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

O aplicativo verifica atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou sempre que ele é aberto, se você ativar essa opção. Uma nova versão encontrada é instalada apenas quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado inicialmente).

O .exe e o AppImage são executados de qualquer pasta em que você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o verificador de ortografia está desligado). Seus vídeos,
imagens e som nunca saem do seu computador.

**Configurações → IA/Internet → Internet** inicia: enquanto estiver desligado, nada no aplicativo vai para a internet, exceto **Verificar
atualizações** (ele tem seus próprios interruptores em Atualizações). Desligá-lo primeiro mostra o que para.

- **Verificar atualizações** (quando você pressiona, ou toda vez que abre, se você ativar isso): pergunta à página de
  Releases deste repositório pela versão mais recente.
- **✨ Descrever uma edição** (apenas se você escolher uma IA, adicionar sua chave e pressionar Fazer): suas palavras e o layout da linha do tempo
  (nomes dos clipes, geralmente os nomes dos arquivos, tempos e configurações) vão para a IA que você escolheu: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), o endereço que você digitou (Outro serviço) ou nenhum lugar fora deste computador (Neste PC, `127.0.0.1:11434`). **Testar** e **Atualizar** pedem a esse serviço sua lista de modelos.
- **Backup para WebDAV / Nextcloud** (apenas se você adicionar esse local e a Internet estiver ligada): a cópia das configurações vai para o endereço que você digitou, com o nome de usuário e a senha do aplicativo que você forneceu.
- **Obter** (Configurações → Ferramentas, apenas com a Internet ligada, quando você pressiona e diz sim): pergunta à página de release do ffmpeg no GitHub
  pela compilação mais recente, então baixa aquele arquivo único (veja [ffmpeg](#ffmpeg)).
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desligada inicialmente) adiciona uma barra que passa por eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (as configurações dele, seus próprios presets de exportação, a lista de projetos recentes se você ativá-la, cópias de pré-visualização, o rascunho do projeto aberto, o volume da pré-visualização, suas chaves de IA se você adicionar alguma, criptografadas, e `logs` com os próprios erros), `Backups` (cópias feitas pelo Backup, apenas se você ativá-lo), `Files` (suas exportações e narrações (`Files\Recordings`), a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenEditor`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho. Configurações → **Onde o app está** mostra isso: **Mostrar** abre a pasta dele, **Mover…** copia-o para uma pasta
  que você escolher, move o Iniciar com o Windows e seus atalhos para o novo arquivo, reinicia a partir dele e exclui o arquivo antigo.
- **Vindo de uma versão anterior:** as configurações dele são movidas para cá uma vez de `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho). Uma chave Claude adicionada em uma versão anterior é mantida: escolha Claude em
  Configurações → AI/Internet para usá-la.
- **Teclas e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem um cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.

**Configurações → Onde os arquivos são salvos → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você altera, o app pergunta se deseja mover o que já está salvo: apenas as exportações feitas lá (a lista de exportações) são movidas; qualquer outra coisa nessa pasta permanece, e se não houver nada do próprio app, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** abre `C:\Users\<you>\aGolden\aGoldenEditor`.

## O que ele grava no seu computador

Enquanto o app está em execução, ele verifica, aproximadamente a cada meio segundo, dois pequenos arquivos de anotação na própria pasta `Configurações`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a anotação e não lê nada dela; ele também exclui uma anotação restante quando inicia. Nada vai para a internet.

- seus projetos (`.agedit`) onde você os salva, e as exportações em C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; ou a pasta que você escolher em
  Exportar);
- as narrações que você grava, em C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- na própria pasta `Configurações`: suas configurações, onde o ffmpeg está se você o escolheu com Choose a file…, a lista de projetos recentes (apenas se você ativar **Remember my recent
  projects**; ✕ remove um), cópias de pré-visualização mais leves
  de vídeos que não podem ser reproduzidos como estão (apenas se você ativar isso), um rascunho do projeto aberto (a cada 20
  segundos apenas se você ativar isso, ou quando você escolher Salvar como rascunho antes de fechar), seus próprios presets de exportação, suas chaves de IA
  (apenas se você adicionar alguma, criptografadas), sua lista de erros (`logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia),
  e `look.json` (seu tema, idioma, barra do aGoldenHub e alternadores de Janela, para que a configuração inicial de outro app aGolden possa
  oferecê-los);
- as cópias do Backup, apenas se você ativar o Backup: em `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) e nos locais que você escolheu;
- enquanto uma linha do tempo muito longa é exportada, sua lista de filtros em um arquivo na própria pasta temporária da exportação.

## ffmpeg

O aplicativo usa **ffmpeg** para adicionar seus vídeos, imagens e sons, cópias de pré-visualização e cada exportação, mas não vem com ele: você o obtém por conta própria, dos seus criadores, sob a própria
licença (a GNU GPL).

- **Windows:** **Configurações → Ferramentas → Get it** (precisa de **Internet** ligada: Configurações → AI/Internet, desligada no início). Somente quando você pressionar, e depois de indicar qual arquivo, o tamanho e de
  onde, ele baixa o build estável mais recente do ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; essa página mostra como cada build é feito e de quais fontes), verifica-o contra o SHA-256 que o GitHub
  fornece para aquele arquivo, e extrai `ffmpeg.exe` e `ffprobe.exe` (com a licença do build) para a própria pasta
  do aplicativo. Um download interrompido é recusado, e nada é deixado parcialmente extraído. Nada é instalado no Windows. A extração usa o próprio `tar.exe` do Windows (em `System32`); se isso falhar, o `Expand-Archive` do
  Windows PowerShell é tentado. Ambos fazem parte do Windows, rodam ocultos e nada mais é enviado pela
  internet. Se nenhum funcionar, a mensagem diz o que cada um respondeu e onde o arquivo baixado é mantido, para
  que você possa extraí-lo você mesmo e usar **Choose a file…** (essa mensagem está apenas em inglês por enquanto).
- O ffmpeg obtido via **Get it** é mantido em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então o ffmpeg obtido em um deles é encontrado pelos outros: obtenha-o uma vez. O arquivo escolhido com **Choose a file…** tem prioridade, depois essa pasta, as pastas de instalação usuais e o PATH.
- **Já tem ffmpeg?** O aplicativo também o encontra nas pastas de instalação usuais, nas pastas do winget, Chocolatey e
  Scoop, e no seu PATH. Ou pressione **Choose a file…** (Configurações → Ferramentas) para apontar para sua cópia (lembrado apenas neste
  dispositivo; **Forget my choice** desfaz isso). Ele nunca procura nas pastas próprias de outros aplicativos.
- **Linux:** instale-o com o gerenciador de pacotes do seu sistema (por exemplo `sudo apt install ffmpeg`).

Até que o ffmpeg esteja lá, o aplicativo informa isso (adicionar arquivos e exportar precisam dele).

## Pop-ups e janelas de comando

Estas são os nomes das próprias abas, telas e botões do aplicativo; onde o texto usa um deles, use exatamente a palavra do aplicativo:
Update → Atualizar

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com seu próprio visual. Uma janela de comando aparece apenas em dois casos, e um
pop-up dentro do aplicativo avisa isso primeiro, explicando o que ele faz: enquanto uma atualização está sendo instalada (**Atualizar para v…**, **Forçar atualização**, ou
**Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows espera o aplicativo fechar, coloca a
nova versão no lugar do antigo .exe, abre o aplicativo novamente e fecha-se), e para **Redefinir o aplicativo** / **Desinstalar**
na Zona de Perigo (ele conclui o trabalho depois que o aplicativo tiver fechado).

**Forçar encerramento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a encerrá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e encerrar aquela cópia; nada mais é executado. **Não** mantém tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e Configurações a reativa. Nenhum outro pop-up tem essa caixa; a Zona de perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** cada release lista o SHA-256 de cada arquivo e faz link para a varredura do VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de registros:** o app não possui um endereço para enviar logs ou relatórios. Sua própria lista de erros permanece neste computador (Configurações → Logs).
- **Build it yourself:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo-o

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles apagam as configurações, a lista de projetos recentes, o rascunho do projeto, seus presets de exportação, a lista de erros e suas chaves de IA (seus arquivos de projeto permanecem onde você os salvou, e as cópias do Backup em `Backups` também permanecem). **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo.

**Do app:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abrir). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e abre-a novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e iniciar com Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é apagado apenas quando está dentro da pasta do app; caso contrário, apague-o você mesmo).
  **Exportações e narrações permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). As
  cópias do Backup em `Backups` também permanecem (a janela pop-up as lista; apague-as você mesmo se quiser que sejam removidas). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do app é removida apenas se nada restar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e apague `aGoldenEditor.exe` onde quer que você o tenha colocado, depois `C:\Users\<you>\aGolden\aGoldenEditor`
(sua pasta `Files` contém o que você salvou, e `Backups` as cópias do Backup: mantenha-as se quiser). Se você ativou *Start with Windows*, desative-o primeiro. As ferramentas obtidas com *Get it* estão em `%LOCALAPPDATA%\aGolden tools` (outros apps aGolden também as usam: apague apenas se nenhum precisar delas).

**Linux:** Feche-o (também da bandeja) e apague `aGoldenEditor.AppImage`, depois `~/aGolden/aGoldenEditor`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou apague seu arquivo em `~/.config/autostart`). Uma chave mantida no seu cofre de chaves do sistema permanece lá até você removê-la
com o app de cofre de chaves do seu desktop. As ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## Licença

MIT, veja [LICENSE](LICENSE). As ferramentas gratuitas que utiliza possuem suas próprias licenças (veja acima). Um projeto de hobby, fornecido como está, sem garantia.
