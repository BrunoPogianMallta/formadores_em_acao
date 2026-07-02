// app.js — ponto de entrada da aplicação
import { initTheme } from "./theme.js";
import { initLanguage } from "./language.js";
import { initNavigation } from "./navigation.js";
import { isPersistent } from "./storage.js";

document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  initNavigation();
  await initLanguage();

  if (!isPersistent()) {
    console.warn(
      "Armazenamento local indisponível: tema e idioma não serão " +
        "lembrados entre sessões (comum em previews em sandbox ou ao " +
        "abrir o arquivo diretamente pelo file://). Ao hospedar o site " +
        "normalmente (http/https), a persistência funciona sem alterações."
    );
  }

  // Registro opcional de service worker para uso como PWA.
  // Adicione um arquivo sw.js na raiz do projeto para habilitar.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.getRegistrations().catch(() => {});
  }
});
