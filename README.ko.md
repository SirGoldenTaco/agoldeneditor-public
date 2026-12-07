<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenEditor

타임라인과 내보내기 대기열을 갖춘 비디오 편집기입니다. Windows 및 Linux용입니다.

- **편집:** 비디오, 그림 및 소리를 추가(또는 드래그 앤 드롭)하고 타임라인의 행에 배치하여 분할, 트리밍, 이동,
  페이드, 크기, 위치, 색상 및 속도를 변경하고 제목 및 색상 배경을 추가하고 음성 해설을 녹음하고 모든 작업을 되돌리기/다시 실행할 수 있습니다. 프로젝트는 사용자가 선택한 위치에 `.agedit` 파일로 저장됩니다.
- **내보내기:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF 또는 오디오만 (MP3, WAV, FLAC)을 선택한 크기, 프레임 속도 및 품질로, 또는 파일 크기로 내보낼 수 있습니다. 내보내기는 대기열에 들어가고 **ffmpeg** (아래 참조: 앱이 설치하도록 도와줍니다. 그래픽 카드의 비디오 인코더가 있는 경우 이를 사용합니다)로 컴퓨터에서 생성됩니다.
- **✨ 편집 내용을 설명하세요** (선택 사항, 기본적으로 꺼짐): Claude API 키 (설정 → Claude)를 사용하여 원하는 내용을 입력 ("0:10에서 0:15까지 자르기", "마지막에 음악 페이드 아웃")하면 Claude가 편집을 수행합니다. 한 번 되돌리기로 모두 취소할 수 있습니다. 타임라인 레이아웃 (클립 이름, 일반적으로 파일 이름, 시간 및 설정)만 전송되며 비디오나 오디오는 절대 전송되지 않습니다. Anthropic에 비용을 지불해야 합니다.
- **AI는 원할 때까지 보이지 않습니다.** 설정 → **AI 기능 표시**를 끄면 앱의 어느 곳에도 AI 관련 내용이 표시되지 않고 모든 AI 설정이 꺼지며 AI로 아무것도 전송되지 않습니다.
- **처음에는 아무것도 켜지지 않습니다.** 설정의 모든 스위치는 꺼진 상태로 시작합니다 (스냅, 초안, 미리보기 복사본, 타임라인의 클립 그림 및 소리 모양, 최근 프로젝트 기억 등). 원하는 대로 켜세요.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. English를 제외한 모든 언어는 로컬 AI 모델로 번역되었으며 이후 검토되었습니다. 몇몇 문장은 영어로 남아 있거나 다소 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 검색 상자가 있는 접을 수 있는 메뉴이며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`web/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리 보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="편집"></a><br><b>편집</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="설정 (모든 항목 꺼짐)"></a><br><b>설정 (모든 항목 꺼짐)</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만들어진 앱 자체 인터페이스입니다 (이름 옆의 작은 *Web* 레이블은 스크린샷을 캡처한 미리 보기 모드입니다). 표시된 경로는 가상입니다 (`C:\Users\You\…`).</sub>

## 첫 실행

처음 실행할 때 (그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 한 번에 한 화면씩 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정 건너뛰기**는 모든 설정을 현재 상태로 유지하며, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 안내를 받을 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼 및 종료 시 먼저 확인 창을 표시합니다.

## Install

[Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenEditor.exe` (설치 불필요).
- **Linux:** `aGoldenEditor.AppImage`: 실행 파일로 허용 (`chmod +x`)한 다음 실행합니다.

이 앱은 업데이트를 확인하기 위해 사용자가 요청할 때만 확인합니다 (설정 → 업데이트 확인). 또는 설정을 켜면 앱을 열 때마다 확인합니다. 새 버전이 발견되면 "업데이트" 버튼을 누르기 전까지는 설치되지 않습니다. "업데이트 확인"을 누를 때 즉시 설치하도록 설정 (설정 → 업데이트, 기본적으로 꺼짐)할 수도 있습니다.

.exe 파일과 AppImage 파일은 어느 폴더에 넣든 실행되며, 언제든지 이동할 수 있습니다. 앱이 데이터를 저장하는 위치는 자체 폴더 ( [Where it keeps things](#where-it-keeps-things) 참조)이며, 앱 파일 옆에 저장되지 않습니다.

## 인터넷으로 전송되는 내용

자체적으로: 아무것도 전송하지 않습니다. 실행 시 (맞춤법 검사가 꺼진 상태) 인터넷에서 어떤 내용도 로드되지 않습니다. 동영상, 사진 및 오디오는 절대로 컴퓨터를 떠나지 않습니다.

- **업데이트 확인** (버튼을 누르거나, 해당 기능을 켜면 실행할 때마다): 이 저장소의 릴리스 페이지에서 최신 버전을 확인합니다.
- **✨ 편집 내용 설명** (해당 기능을 켜고, 키를 추가하고, 실행 버튼을 눌러야 함): 사용자의 단어와 타임라인 레이아웃 (클립 이름, 일반적으로 파일 이름, 시간 및 설정)이 사용자의 키와 함께 Anthropic API로 전송됩니다.
- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)로 연결됩니다. **앱 하단에 aGoldenHub 막대 표시** (기본적으로 꺼짐)는 해당 앱들을 탐색할 수 있는 막대를 추가합니다. 둘 다 일반 링크이며, 클릭할 때까지 어떤 내용도 로드되거나 전송되지 않습니다.

## 데이터를 저장하는 위치

- **Windows:** 앱이 저장하는 모든 것은 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenEditor`에 있습니다.
  `Settings` (설정, 최근 프로젝트 목록 (활성화한 경우), 미리보기 복사본, 열려 있는 프로젝트의 초안, 미리보기 볼륨, Claude API 키 (추가한 경우)), `Files` (내보내기 파일 및 음성 해설 (`Files\Recordings`), 다른 폴더를 선택하지 않는 한) 및 앱에 보조 프로그램이 필요한 경우 `bin` (시작할 때마다 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음)이 있습니다. 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** `~/aGolden/aGoldenEditor`와 동일합니다.
- **.exe (또는 AppImage)는 어느 폴더에든 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 전환:** 설정이 한 번 `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`)에서 이곳으로 이동합니다. 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더에 파일이 남아 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키 (Claude API 키)는 암호화되어 저장됩니다:** Windows에서는 계정에 대한 Windows 자체 보호 (DPAPI)를 사용하고, Linux에서는 시스템 키링 (키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함)을 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

**설정 → 변경…**을 통해 다른 폴더를 선택하고, **기본값 사용**으로 되돌립니다. 변경하면 앱에서 이미 저장된 내용을 이동할지 묻습니다. 내보낸 파일 목록만 이동하고, 해당 폴더의 다른 내용은 그대로 유지되며, 앱의 파일이 없는 경우 아무것도 묻지 않습니다. 설정 → **이 앱의 폴더** → **열기**를 클릭하면 앱 자체의 위치를 확인할 수 있습니다.

## 컴퓨터에 기록되는 내용

앱이 실행되는 동안, 앱은 자체 `Settings` 폴더에서 두 개의 작은 메모 파일을 약 2초마다 확인합니다: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 업데이트, 제거 또는 앱을 닫기 전, 또는 앱의 **강제 종료**를 선택했을 때 (열려 있는 복사본은 정상적인 방법으로 종료됨) 남기는 `quit.txt` 파일과, aGoldenHub에서 앱이 이미 열려 있는 상태에서 해당 앱을 클릭했을 때 (앱이 전면으로 옴) 남기는 `raise.txt` 파일입니다. 앱은 메모 파일을 삭제하고 그 안의 내용을 읽지 않습니다. 또한 시작 시 남은 파일을 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다.

- 프로젝트(`.agedit`) 파일 저장 위치와 C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; 또는 내보내기 설정에서 선택한 폴더)의 내보내기 파일;
- 녹음한 음성 파일, C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings에 저장;
- `Settings` 폴더: 설정, 파일 선택…을 통해 선택한 ffmpeg 위치, 최근 프로젝트 목록 (**최근 프로젝트 기억하기**를 켜야만 활성화; ✕를 누르면 하나가 제거됨), 재생할 수 없는 비디오의 가벼운 미리보기 복사본 (해당 기능을 켜야만 활성화), 열려 있는 프로젝트의 초안 (20초마다 또는 닫기 전에 '초안으로 저장'을 선택할 때만 저장).

## ffmpeg

앱은 비디오, 사진, 오디오를 추가하고, 미리보기 복사본을 만들고, 모든 내보내기를 위해 **ffmpeg**를 사용하지만, 함께 제공되지는 않습니다. GNU GPL 라이선스에 따라 직접 제작사에서 구해야 합니다.

- **Windows:** **설정 → 도구 → 다운로드**. 이 버튼을 누르고 파일, 크기, 위치를 지정하면 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; 해당 페이지에서 각 빌드가 어떻게 만들어졌고 어떤 소스에서 가져왔는지 확인할 수 있음)에서 최신 안정 버전의 ffmpeg 빌드를 다운로드합니다. 다운로드한 파일의 SHA-256 체크섬을 GitHub에서 제공하는 값과 비교하고, `ffmpeg.exe` 및 `ffprobe.exe` (빌드의 라이선스와 함께)를 앱의 폴더에 압축 해제합니다. Windows에 별도로 설치되지 않습니다. 압축 해제는 Windows 자체의 `tar.exe` ( `System32`에 있음)를 사용하며, 실패할 경우 Windows PowerShell의 `Expand-Archive`를 시도합니다. 둘 다 Windows의 일부이며 숨겨진 상태로 실행되며, 추가적인 인터넷 통신은 발생하지 않습니다. 둘 다 작동하지 않으면 각 프로그램의 응답 메시지와 다운로드된 파일의 위치가 표시되므로 직접 압축을 풀고 **파일 선택…** (이 메시지는 현재 영어로만 표시됨)을 사용할 수 있습니다.
- **다운로드**에서 가져온 ffmpeg는 `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) 폴더에 저장됩니다. 다른 aGolden 앱도 동일한 폴더를 사용하므로, 다른 앱에서 ffmpeg를 다운로드하면 다른 앱에서도 찾을 수 있습니다. 한 번만 다운로드하면 됩니다. 앱은 먼저 이 폴더, 선택한 파일, 일반 설치 폴더 및 PATH를 순서대로 검색합니다.
- **이미 ffmpeg가 설치되어 있나요?** 앱은 일반 설치 폴더, winget, Chocolatey 및 Scoop 폴더, 그리고 PATH에서도 ffmpeg를 찾습니다. 또는 **파일 선택…** (설정 → 도구)을 눌러 ffmpeg가 설치된 위치를 지정할 수 있습니다 (이 장치에서만 기억되며, **선택 취소**를 누르면 설정이 초기화됩니다). 다른 앱의 폴더는 검색하지 않습니다.
- **Linux:** 시스템 패키지 관리자를 사용하여 설치하십시오 (예: `sudo apt install ffmpeg`).

ffmpeg가 설치되어 있지 않으면 앱에서 알려줍니다 (파일 추가 및 내보내기에 필요함).

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 자체적인 모양을 가집니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 해당 작업을 설명합니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 기존 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 스스로 닫습니다), 그리고 위험 구역의 **앱 초기화** / **제거** 시 (앱이 닫힌 후 작업을 완료합니다).

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우 팝업이 이를 알리고 먼저 확인합니다. **예**를 클릭하면 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청하고 (Windows는 자체 질문을 표시함) 해당 복사본을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (**종료 전 확인**이 켜져 있을 때 표시됨)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소에 있습니다 (`desktop/` 및 `web/`).
- **GitHub에서 빌드:** 모든 릴리스는 이 코드에서 GitHub Actions에 의해 생성됩니다 ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub 자체 서버(Windows 및 Linux)에서 빌드되며, 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일을 생성한 빌드를 기록합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스에는 모든 파일의 SHA-256이 나열되어 있으며 VirusTotal 검사 링크(약 70개의 백신 엔진)가 연결되어 있습니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나, PC에서 (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다. 설정, 최근 프로젝트 목록, 프로젝트 초안, Claude API 키가 삭제됩니다(프로젝트 파일은 저장한 위치에 그대로 유지됩니다). **저장한 파일은** 아래 확인란을 선택하지 않는 한 유지됩니다.

**앱 내:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누르면 앱에서 한 번 더 확인하고 무엇이 삭제되고 무엇이 유지되는지 정확히 보여줍니다. '예'라고 응답해야만 실행됩니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin`, 바로 가기, Windows 시작 시 (Linux: 로그인 시) 항목을 제거한 다음 .exe 파일의 위치를 알려줍니다(이 파일도 앱 폴더 안에 있는 경우에만 삭제됩니다. 그렇지 않은 경우 직접 삭제해야 합니다). **내보내기 및 음성 해설은** **저장된 파일도 삭제 (N개 파일, X MB)** (기본적으로 선택 해제됨)를 선택하지 않는 한 유지됩니다. 사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 트레이에서도 닫고 `aGoldenEditor.exe`를 어디에 두었든 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenEditor`를 삭제합니다(그 안의 `Files` 폴더에는 저장한 내용이 있습니다. 필요하면 보관하세요). *Windows 시작 시 시작*을 켜둔 경우 먼저 끄세요. *다운로드*로 얻은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다(다른 aGolden 앱도 사용하므로 필요하지 않은 경우에만 삭제하세요).

**Linux:** 트레이에서도 닫고 `aGoldenEditor.AppImage`를 삭제한 다음 `~/aGolden/aGoldenEditor`를 삭제합니다. *로그인 시 시작*을 켜둔 경우 먼저 끄세요(또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 제거할 때까지 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요.

## 라이선스

MIT, [LICENSE](LICENSE) 참조. 무료로 사용하는 도구는 자체 라이선스를 가지고 있습니다(위 참조). 보증 없이 제공되는 취미 프로젝트입니다.
