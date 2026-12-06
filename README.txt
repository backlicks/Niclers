NICLERS v0.4 — CODE LAB

Содержимое:
- 120 существующих уроков: 30 на Python, JavaScript, HTML/CSS и Kotlin.
- Отдельная вкладка Code Lab в нижней навигации.
- Редактор и сохранение проектов отдельно для каждого языка на устройстве.
- Пример кода и очистка редактора.
- JavaScript запускается в sandbox iframe.
- HTML/CSS отображается в sandbox-предпросмотре.
- Python и Kotlin открывают внешние компиляторы; код копируется в буфер обмена, если браузер разрешает.
- Существующие прогресс, сердца и настройки v0.3 сохраняются.

ОГРАНИЧЕНИЯ:
- Для внешних Python/Kotlin-компиляторов нужен интернет.
- Для полноценного встроенного запуска Python/Kotlin нужен собственный сервер компиляции или локальные runtime-пакеты. В этом прототипе это не заявляется как встроенная функция.
- Проекты Code Lab хранятся локально в localStorage, без облачной синхронизации.

СБОРКА APK:
1. Загрузить содержимое архива в GitHub-репозиторий (заменив старые файлы).
2. Открыть Actions → Build Niclers APK → Run workflow.
3. После зелёного статуса открыть запуск и скачать артефакт Niclers-v0.4-debug-apk.


NICLERS v0.6
- Code Lab has a local Cat hint helper for JavaScript, Python, HTML/CSS and Kotlin. Hints are rule-based examples, not an online AI assistant.
- Code is autosaved locally while typing, when switching languages, and when the app is backgrounded or closed. The save status is shown above the editor.
- Existing lesson progress and saved Code Lab projects are preserved.
