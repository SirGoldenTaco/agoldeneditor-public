<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

타임라인과 내보내기 대기열을 갖춘 비디오 편집기입니다. Windows 및 Linux용.

- **비디오가 우선:** 컴퓨터에서 비디오는 가장자리에 맞춰 표시되며 버튼은 비디오 위에 겹쳐 있고, 미디어는 그 아래에 하나의 필름 스트립으로 표시됩니다(검색 상자 포함), 그 아래에 타임라인이 있습니다. 클립(또는 프로젝트)의 설정은 비디오 위에 열립니다. 좁은 창에서는 스택된 페이지 레이아웃을 유지합니다.
- **편집:** 비디오, 사진, 소리 추가(또는 드롭), 타임라인의 행에 배치, 분할, 트리밍, 이동, 페이드, 클립의 크기, 위치, 색상, 속도 변경, 제목 및 색상 배경 추가, 보이스오버 녹음, 그리고 모든 작업에 대해 실행 취소 / 다시 실행. 프로젝트는 사용자가 원하는 위치에 `.agedit` 파일로 저장됩니다.
- **전환 및 효과:** Dissolve, Dip to black, 오른쪽 또는 왼쪽에서 Slide in; **Blur an area**(얼굴, 이름, 번호판), **Green screen**, 짧은 클립용 **Backwards**. 미리보기와 내보내기는 동일한 작업을 수행합니다.
- **자르기**(분할 옆, 또는 **R**): 화면에서 남길 부분을 그리거나 모양을 고르세요. 누군가를 따라가도록 그 부분이 클립 동안 시작 위치에서 끝 위치로 움직일 수도 있습니다.
- **여러 프로젝트를 동시에**: 위쪽 막대에서 프로젝트마다 자기 탭이 있습니다(**Ctrl+T**로 열기, 최대 12개). 실행 취소와 미리보기도 따로입니다. 모든 내보내기는 하나의 대기열을 함께 씁니다.
- **소리:** 볼륨은 클립 전체에서 변경될 수 있습니다; **Under other sound**는 다른 행에 소리가 있을 때 소리 클립의 볼륨을 6, 12 또는 18 dB 낮춥니다; **Remove silences**는 변경 전에 제거될 부분(빨간색으로 표시)을 보여주며, 시도해 볼 수 있는 세 가지 설정이 있습니다.
- **내보내기:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF 또는 소리만(MP3, WAV, FLAC)으로, 사용자가 선택한 크기, 프레임률, 품질로 내보내거나 파일 크기로 축소할 수 있습니다. **Presets**(YouTube 1080p 및 4K, Discord 10 MB, Small file, GIF, Sound only, Master, 사용자 정의), 비디오의 한 프레임과 예상 파일 크기 표시. 내보내기는 큐에 추가되며 **ffmpeg**에 의해 사용자의 컴퓨터에서 생성됩니다(아래 참조: 앱이 설치하도록 도와주며, 그래픽 카드에 비디오 인코더가 있으면 이를 사용). 한 번의 내보내기에는 클립이 너무 많은 타임라인: 앱은 In과 Out을 사용하여 부분별로 내보내라고 안내합니다.
- **✨ 편집 설명** (선택 사항, 기본 꺼짐: 설정 → AI/인터넷은 Off로 시작): 원하는 내용을 작성("0:10에서 0:15로 자르기", "끝에서 음악 페이드 아웃")하면 선택한 AI가 편집을 수행합니다; 실행 취소 한 번으로 모두 되돌릴 수 있습니다. 타임라인의 레이아웃(클립 이름, 보통 파일 이름, 시간 및 설정)만 전송되며, 비디오나 소리는 절대 전송되지 않습니다. 응답 주체는 사용자가 선택합니다: **Claude**(사용자 자신의 키, `api.anthropic.com`), **OpenRouter**(사용자 자신의 키, `openrouter.ai`; 무료 모델은 전송된 내용을 저장할 수 있는 제공업체에서 실행되며, 카드에 명시됨), **Other service**(입력하는 OpenAI 호환 주소 및 키) 또는 **On this PC**(`127.0.0.1:11434`의 Ollama: 아무것도 컴퓨터를 벗어나지 않음). 여러 개를 선택하면 각 ✨가 이번에는 누가 응답할지 묻습니다.
- **AI는 Off로 시작하고 인터넷은 꺼져 있습니다.** 설정 → AI/인터넷에서 AI를 선택할 때까지 앱 어디에도 ✨ 바가 표시되지 않으며, AI로 아무것도 전송되지 않습니다. **인터넷**이 꺼져 있는 동안, 업데이트 확인(자체 스위치)을 제외하고 앱의 어떤 것도 온라인으로 연결되지 않습니다.
- **백업 (선택 사항, 기본 꺼짐):** 설정 옆의 저장 아이콘. 사용자가 선택한 위치에 이 앱의 설정 복사본: 폴더(OneDrive, Google Drive, Dropbox 폴더도 작동), USB 키, 또는 WebDAV / Nextcloud(입력하는 주소, 인터넷이 켜져 있을 때만). 키는 비밀번호로 잠글 때만 복사본에 포함됩니다(AES-256-GCM). **Compare**는 복사본이 변경할 내용을 표시하고 **Bring back**은 복원합니다.
- **설정 → Logs:** 앱은 이 컴퓨터에만 자체 오류의 짧은 목록을 유지합니다(`Settings\logs\errors.txt`, 최대 512 KB); 아무것도 전송되지 않습니다. **Export my logs**는 사용자 이름, 이 컴퓨터의 이름, 홈 폴더, 이메일 및 인터넷 주소와 키를 제거한 복사본을 저장하고, 저장 전에 표시합니다.
- **다른 aGolden 앱과 동일한 외관:** 상단 행의 탭, 오른쪽에 설정. 넓은 창에서 설정은 보드입니다: 모든 그룹이 2 또는 3열의 카드, 상단에 검색 하나(유사한 매칭도 찾음), Updates와 Danger zone이 하단 전체에 걸쳐 배치됩니다. 큰 텍스트(150%, 200%)는 더 좁은 창으로 간주되며, 터치스크린에서는 왼쪽 또는 오른쪽으로 스와이프하여 탭을 변경합니다.
- **처음에는 아무것도 켜져 있지 않습니다.** 설정의 모든 스위치는 꺼져서 시작합니다(스냅, 초안, 미리보기 복사본, 타임라인의 클립 이미지 및 소리 모양, 최근 프로젝트 기억, 백업, 기타): 원하는 것을 켜세요.

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. 영어를 제외한 모든 언어는 로컬 AI 모델로 번역된 후
검수되었습니다: 일부 줄은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 제안 환영합니다 (이슈를 열어 주세요).

앱은 기기의 언어가 지원되는 경우 해당 언어로, 그렇지 않으면 영어로 열립니다. **설정 → Language**를 통해 언제든지 변경할 수 있습니다: 접을 수 있는 메뉴로, 검색 상자가 있으며 각 언어는 해당 언어의 고유 명칭으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다(`web/lang/`): 온라인으로 번역되지 않으며 아무것도 다운로드되지 않습니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="편집"></a><br><b>편집</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="설정 (모두 꺼짐)"></a><br><b>설정 (모두 꺼짐)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="자르기"></a><br><b>자르기</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 제작된 앱 자체의 인터페이스입니다(이름 옆의 작은 *Web* 라벨은 캡처가 수행된 미리보기 모드입니다). 표시된 경로는 가상의 것입니다(`C:\Users\You\…`).</sub>

## 첫 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **Start setup**이 모든 설정을 순서대로 진행합니다: 건너뛸 수 있는 단계의 경로이며, 각 단계의 설정은 변경한 내용과 **실행 취소**, 항상 표시되는 뒤로 및 다음을 가진 큰 카드로 표시됩니다. 변경하지 않는 한 아무것도 바뀌지 않으며, **Start setup 건너뛰기**는 모든 것을 그대로 두며, 설정 → Start setup → **Start setup 다시 실행**은 다시 표시합니다. 이 컴퓨터의 다른 aGolden 앱이 선택 사항을 저장한 경우, 설정은 해당 앱의 테마, 언어, aGoldenHub 바 및 Window 전환을 가져올 수 있습니다(처음에는 꺼짐; 이 컴퓨터의 해당 앱의 폴더만 읽음). **종료 전 확인** (설정, 꺼짐)은 X 및 Quit이 먼저 확인하도록 합니다.

## 설치

[Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenEditor.exe` (설치 불필요).
- **Linux:** `aGoldenEditor.AppImage`: 프로그램으로 실행할 수 있도록 허용(`chmod +x`)한 후 시작하세요.

앱은 사용자가 요청할 때(설정 → 업데이트 확인)만 업데이트를 확인하거나, 해당 옵션을 켜면 앱을 열 때마다 확인합니다. 발견된 새 버전은 **업데이트** 버튼을 누를 때만 설치되며, **업데이트 확인 시 즉시 설치** 옵션(설정 → 업데이트, 기본값: 꺼짐)을 켜지 않은 경우입니다.

.exe 파일과 AppImage는 어떤 폴더에 두어도 실행할 수 있으며, 언제든 이동할 수 있습니다: 앱이 저장하는 데이터는
해당 앱의 자체 폴더에 저장되며(자세한 내용은 [저장 위치](#where-it-keeps-things) 참조), 앱 파일 옆에 저장되지 않습니다.

## 인터넷으로 전송되는 내용

기본적으로: 아무것도 전송되지 않습니다. 앱이 열릴 때 인터넷에서 아무것도 로드되지 않습니다(철자 검사기는 꺼져 있음). 사용자의 동영상,
사진 및 사운드는 컴퓨터를 벗어나지 않습니다.

**설정 → AI/인터넷 → 인터넷**을 켜면: 꺼져 있는 동안에는 **업데이트 확인**을 제외하고 앱의 어떤 것도 온라인으로 연결되지 않습니다(업데이트 항목 아래에 자체 스위치가 있음). 먼저 꺼두면 어떤 기능이 중단되는지 확인할 수 있습니다.

- **업데이트 확인**(버튼을 누를 때, 또는 해당 옵션을 켜면 앱이 열릴 때마다): 이 저장소의
  Releases 페이지에 최신 버전을 요청합니다.
- **✨ 편집 설명**(AI를 선택하고 키를 추가한 후 실행을 누를 경우에만): 사용자의 텍스트와 타임라인의 레이아웃
  (클립 이름, 일반적으로 파일 이름, 시간 및 설정)이 선택한 AI로 전송됩니다: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), 사용자가 입력한 주소(Other service), 또는 이 컴퓨터 밖으로 나가지 않는 곳(On this PC, `127.0.0.1:11434`). **테스트**와 **새로고침**은 해당 서비스에 모델 목록을 요청합니다.
- **WebDAV / Nextcloud에 백업**(해당 위치를 추가하고 인터넷이 켜져 있을 경우에만): 설정 사본이 사용자가 입력한 주소로 전송되며, 제공한 사용자 이름과 앱 비밀번호가 함께 전송됩니다.
- **받기**(설정 → 도구, 인터넷이 켜져 있을 때만, 버튼을 누르고 확인을 선택할 경우): ffmpeg의 GitHub 릴리스 페이지에
  최신 빌드를 요청한 후 해당 파일 하나를 다운로드합니다([ffmpeg](#ffmpeg) 참조).
- **aGoldenHub 카드 및 바**(설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 링크와 함께 표시합니다; **앱 하단에 aGoldenHub 바 표시**(기본값: 꺼짐)를 켜면 해당 앱들을 순환하는 바가 추가됩니다. 둘 다 단순한 링크입니다: 하나를 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

## 데이터 보관 위치

- **Windows:** 앱이 유지하는 모든 내용은 Windows 계정 내의 한 폴더, `C:\Users\<you>\aGolden\aGoldenEditor`에 있습니다:
  `Settings` (앱 설정, 사용자 내보내기 프리셋, 활성화한 경우 최근 프로젝트 목록, 미리보기 사본, 열려 있는 프로젝트 초안, 미리보기 볼륨, 추가한 경우 AI 키(암호화), 자체 오류를 담은 `logs`), `Backups` (Backup이 만든 사본, 활성화한 경우에만), `Files` (다른 폴더를 선택하지 않는 한 사용자 내보내기 및 보이스오버(`Files\Recordings`)) 그리고, 앱이 보조 프로그램이 필요한 경우 `bin` (모든 시작 전에 SHA-256으로 검증; 임시 폴더에서 실행되지 않음). 계정만 열 수 있으므로 공유 PC의 각 계정은 각각 독립적입니다.
- **Linux:** `~/aGolden/aGoldenEditor`에 동일하게 저장됩니다.
- **.exe (또는 AppImage)는 어떤 폴더에나 둘 수 있으며** 언제든 이동할 수 있습니다: 어디에 있는지와 무관합니다. 스스로 이동하지 않습니다. 설정 → **앱 위치**에서 확인합니다: **보기**는 해당 폴더를 열고, **이동…**은 사용자가 선택한 폴더로 복사하고, Windows 시작 시 실행 및 단축키를 새 파일로 이동한 후, 그곳에서 재시작하고, 기존 파일을 삭제합니다.
- **이전 버전에서 넘어온 경우:** 설정은 `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`)에서 한 번만 여기로 이동됩니다;
  복사본이 확인된 후에만 이전 폴더가 삭제됩니다. 이전 버전이 사용했던 파일 폴더에 여전히 파일이 남아 있으면 계속 사용되며 (스스로 이동하지 않음). 이전 버전에서 추가한 Claude 키는 유지됩니다: 설정 → AI/인터넷에서 Claude를 선택하여 사용합니다.
- **키와 비밀번호 (AI 키, WebDAV 및 Backup 비밀번호)는 암호화되어 저장됩니다:** Windows에서는 계정 보호 기능(DPAPI)을 사용하고, Linux에서는 시스템 키링을 사용합니다 (키링이 없는 경우: 앱 실행 중에만 유지되므로 다음에는 다시 입력해야 함).
  이전 버전에서 평문으로 저장된 항목은 처음 읽을 때 암호화됩니다.

**설정 → 파일 저장 위치 → 변경…**에서 다른 폴더를 선택할 수 있으며, **기본값 사용**으로 되돌릴 수 있습니다. 변경할 때 앱은 이미 저장된 항목을 이동할지 묻습니다: 해당 폴더에 만든 내보내기(내보내기 목록)만 이동하며, 그 폴더의 다른 항목은 그대로 두고, 앱 자체의 항목이 없으면 묻지 않습니다. 설정 → **이 앱의 폴더** → **열기**를 누르면 `C:\Users\<you>\aGolden\aGoldenEditor`가 열립니다.

## 컴퓨터에 기록하는 내용

앱이 실행되는 동안, 앱은 자체 `Settings` 폴더에 있는 두 개의 작은 메모 파일(`quit.txt`과 `raise.txt`)을 약 2초에 한 번씩 확인합니다. `quit.txt`는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 앱을 업데이트하거나, 제거하거나, 닫기 전에 남기거나, 또는 **Force close**를 선택할 때 두 번째 앱 복사본이 남기는 파일입니다(이 경우 이미 열려 있는 앱은 정상적인 방식으로 종료됩니다). `raise.txt`는 앱이 이미 열려 있는 상태에서 aGoldenHub에서 해당 앱을 클릭할 때 aGoldenHub가 남기는 파일입니다(앱이 앞으로 올라옵니다). 앱은 메모 파일을 삭제할 뿐 그 내용에서 아무것도 읽지 않으며, 시작 시에도 남아 있는 메모 파일을 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다.

- 저장한 위치의 프로젝트(`.agedit`)와 C:\Users\<you>\aGolden\aGoldenEditor\Files에 있는 내보내기 파일(Linux: ~/aGolden/aGoldenEditor/Files; 또는
  내보내기에서 선택한 폴더);
- 녹음한 음성 더빙, C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings에 저장;
- `Settings` 폴더 내부: 앱 설정, Choose a file…로 선택한 경우의 ffmpeg 위치, 최근 프로젝트 목록(**Remember my recent
  projects**를 켠 경우에만; ✕를 누르면 하나 삭제됨), 그대로 재생할 수 없는 비디오의 가벼운 미리보기 복사본(해당 기능을 켠 경우에만), 열려 있는 프로젝트의 초안(해당 기능을 켠 경우에만 20초마다, 또는 닫기 전에 Save as draft를 선택할 때), 사용자 정의 내보내기 프리셋, AI 키(추가한 경우에만, 암호화됨), 오류 목록(`logs\errors.txt`, 최대 512 KB, 이전 파일 1개 유지; Reset을 누르면 비워짐),
  그리고 `look.json`(테마, 언어, aGoldenHub 바 및 Window 전환 설정으로, 다른 aGolden 앱의 시작 설정에서 이를 제공할 수 있도록 함);
- Backup의 복사본, Backup을 켠 경우에만: `C:\Users\<you>\aGolden\aGoldenEditor\Backups`(Linux
  `~/aGolden/aGoldenEditor/Backups`)와 사용자가 선택한 위치에 저장;
- 매우 긴 타임라인을 내보내는 동안, 내보내기 전용 임시 폴더에 있는 파일에 필터 목록을 저장.

## ffmpeg

이 앱은 비디오, 사진 및 사운드 추가, 미리보기 사본 및 모든 내보내기에 **ffmpeg**를 사용하지만 함께 제공되지 않습니다: 자체 라이선스(GNU GPL) 하에 제작사로부터 직접 받아야 합니다.

- **Windows:** **설정 → 도구 → Get it** (설정 → AI/Internet에서 **인터넷**이 켜져 있어야 하며, 처음에는 꺼져 있습니다). 버튼을 누르고, 어떤 파일인지, 크기가 얼마인지, 어디서 가져올 것인지 확인한 후에만, [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; 해당 페이지는 각 빌드가 어떻게 만들어졌고 어떤 소스에서 가져왔는지 보여줍니다)에서 최신 안정판 ffmpeg 빌드를 다운로드하고, GitHub가 해당 파일에 대해 제공하는 SHA-256과 대조하여 확인한 후, 빌드 라이선스와 함께 `ffmpeg.exe`와 `ffprobe.exe`를 앱의 자체 폴더에 압축 해제합니다. 중간에 끊긴 다운로드는 거부되며, 절반만 압축 해제된 내용은 남지 않습니다. Windows에 아무것도 설치되지 않습니다. 압축 해제는 Windows 자체의 `tar.exe`(`System32`에 있음)를 사용하며, 실패하면 Windows PowerShell의 `Expand-Archive`를 시도합니다. 둘 다 Windows의 일부이며, 숨겨진 상태로 실행되며, 인터넷을 통해 더 이상 아무것도 전송되지 않습니다. 둘 다 작동하지 않으면, 메시지에 각각의 응답 내용과 다운로드된 파일이 저장된 위치가 표시되므로, 직접 압축 해제한 후 **Choose a file…**을 사용할 수 있습니다(해당 메시지는 현재 영어로만 제공됩니다).
- **Get it**으로 받은 ffmpeg는 하나의 폴더, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)에 저장됩니다. 다른 aGolden 앱들도 동일한 폴더를 사용하므로, 그중 하나에서 받은 ffmpeg는 다른 앱에서도 찾을 수 있습니다: 한 번만 받으세요. **Choose a file…**로 선택한 파일이 우선하며, 그 다음이 이 폴더, 일반적인 설치 폴더 및 PATH입니다.
- **이미 ffmpeg가 있습니까?** 앱은 일반적인 설치 폴더, winget, Chocolatey 및 Scoop의 폴더, 그리고 PATH에서도 찾습니다. 또는 **Choose a file…** (설정 → 도구)을 눌러 복사본을 지정할 수 있습니다(이 장치에만 기억됨; **Forget my choice**로 되돌릴 수 있음). 다른 앱의 자체 폴더는 절대 검색하지 않습니다.
- **Linux:** 시스템의 패키지 매니저로 설치하세요 (예: `sudo apt install ffmpeg`).

ffmpeg가 준비될 때까지, 앱은 그렇게 표시합니다(파일 추가와 내보내기에 필요합니다).

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 고유한 스타일로 표시됩니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 이를 알리고 해당 동작을 설명합니다: 업데이트가 설치되는 동안(**Update to v…**, **Force update**, 또는 **Install right away when I press Check for updates**: Windows의 자체 명령 프롬프트가 앱이 닫힐 때까지 대기한 후, 기존 .exe 대신 새 버전을 배치하고 앱을 다시 열며 스스로 닫힘)과 Danger zone의 **Reset the app** / **Uninstall**의 경우(앱이 닫힌 후 작업을 완료).

**Force close**(이미 하나 열려 있는 상태에서 두 번째 사본을 열 때 제공됨): 열려 있는 사본이 관리자 권한으로 실행 중이고 Windows가 닫기를 거부하면, 팝업이 이를 알려주고 먼저 확인을 요청합니다. **Yes**를 선택한 후에만 앱이 Windows PowerShell을 창 없이 한 번 실행하여 Windows에 관리자 권한을 요청(Windows가 자체 질문을 표시)하고 해당 사본을 닫습니다. 그 외에는 아무것도 실행되지 않습니다. **No**를 선택하면 모든 것이 그대로 유지됩니다.

**Quit …?** 질문(**Ask before quitting**이 켜져 있을 때 표시됨)에는 **Don't ask again** 상자가 있습니다: 이 상자를 체크하고 **Quit**을 누르면 **Ask before quitting**이 꺼지고, 설정에서 다시 켜집니다. 다른 팝업에는 이러한 상자가 없으며, Danger zone과 파일 이동 또는 삭제 관련 작업은 매번 확인을 요청합니다.

## 직접 확인하기

- **코드:** 앱 실행에 필요한 모든 것이 이 저장소(`desktop/` 및 `web/`)에 있습니다.
- **GitHub에 의해 빌드됨:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))를 기반으로 GitHub Actions가 GitHub 자체의 머신(Windows 및 Linux)에서 생성합니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드로 링크합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하여:

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** 모든 릴리스는 각 파일의 SHA-256을 나열하고 VirusTotal 스캔(약 70개의 안티바이러스 엔진)을 링크합니다.
- **로그 서버 없음:** 앱에는 로그나 보고서를 전송할 주소가 없습니다. 자체 오류 목록은 이 컴퓨터에 유지됩니다(설정 → Logs).
- **직접 빌드하기:** 저장소를 포크하고 *Build apps* 워크플로를 실행하거나, PC에서(Node.js 22) 실행하세요:

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화**와 **설치 제거**는 되돌릴 수 없습니다: 설정, 최근 프로젝트 목록, 프로젝트 초안, 내보내기 프리셋, 오류 목록 및 AI 키가 삭제됩니다(프로젝트 파일은 저장한 위치에 그대로 유지되며, `Backups`에 있는 백업 복사본도 유지됩니다). 아래 상자를 체크하지 않는 한 **저장한 파일은 유지**됩니다.

**앱에서:** 설정 → **위험 구역**(짙은 빨간색, 열기까지 접혀 있음). 버튼을 3회 누르면 앱이
한 번 더 확인하고 정확히 무엇이 삭제되고 무엇이 유지되는지 표시합니다. 확인하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **설치 제거**는 `Settings`와 `bin`, 바로가기 및 Windows 시작 시 실행(Linux: 로그인 시 실행)을 제거한 후
  .exe 파일의 위치를 알려줍니다(앱 폴더 안에 있는 경우에만 함께 삭제되며, 그렇지 않으면 직접 삭제해야 합니다).
  **내보낸 파일과 음성 더빙은 유지**되지만, **저장한 파일도 함께 삭제(N개 파일, X MB)**를 체크하면 다릅니다(기본값은 체크 해제). `Backups`에 있는 백업 복사본도 유지됩니다(팝업에 목록이 표시됩니다. 삭제하려면 직접 삭제해야 합니다). 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 안에 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 닫기(트레이에서도)하고 `aGoldenEditor.exe`를 어디에 두었든 삭제한 후 `C:\Users\<you>\aGolden\aGoldenEditor`를
삭제합니다(`Files` 폴더에는 저장한 내용이, `Backups`에는 백업 복사본이 있습니다: 유지하려면 그대로 두세요). *Windows 시작 시 실행*을 켰다면 먼저 끄세요. *받기*로 받은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다(다른 aGolden 앱도 이를 사용하므로: 아무 앱도 사용하지 않을 때만 삭제하세요).

**Linux:** 닫기(트레이에서도)하고 `aGoldenEditor.AppImage`를 삭제한 후 `~/aGolden/aGoldenEditor`를
삭제합니다. *로그인 시 실행*을 켰다면 먼저 끄세요(또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 제거할 때까지 그대로 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 라이선스

MIT, [LICENSE](LICENSE) 참조. 사용하는 무료 도구에는 각각의 라이선스가 있습니다(위 참조). 취미 프로젝트로, 있는 그대로 제공되며 보증이 없습니다.
