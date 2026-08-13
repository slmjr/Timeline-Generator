# Security and privacy

Timeline Generator is a browser-only application. Accepted events are stored in the current browser profile. Journal files are read into memory and are not stored as raw files.

Private local extraction makes no network request. Optional AI extraction sends selected journal text directly to the provider configured by the user, and only after the user checks the consent box. API keys are session-only by default; remembering a key is an explicit opt-in and stores it in browser storage.

Browser-based API keys can be inspected by software or people with access to the same browser profile. Use a restricted key when the provider supports one, monitor usage, and use **Forget API keys** after use on a shared device.

To report a vulnerability, open a GitHub issue without including private journal material, API keys, wallet seed phrases, or other secrets.
