(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];

  // ---- Menú en celulares ----
  var boton = document.querySelector(".menu-boton");
  var menu = document.getElementById("menu-principal");
  if (boton && menu) {
    boton.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---- Medición de clics de contacto (mail, WhatsApp, formulario) ----
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var metodo = null;
    if (href.indexOf("mailto:") === 0) metodo = "email";
    else if (href.indexOf("wa.me/") !== -1) metodo = "whatsapp";
    else if (/#formulario$/.test(href)) metodo = "formulario";
    else if (/edicionesgodot|halleyediciones/.test(href)) metodo = "compra_editorial";
    if (!metodo) return;
    window.dataLayer.push({ event: "clic_contacto", metodo_contacto: metodo, enlace: href });
    if (typeof window.fbq === "function" && metodo !== "compra_editorial") window.fbq("track", "Contact");
  });

  // ---- Formulario (Web3Forms) ----
  var formularios = document.querySelectorAll("[data-formulario]");
  Array.prototype.forEach.call(formularios, function (form) {
    var estado = form.querySelector(".formulario__estado");

    function mostrar(texto, tipo) {
      estado.textContent = texto;
      estado.className = "formulario__estado " + (tipo || "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var faltan = [];
      Array.prototype.forEach.call(form.querySelectorAll("[required]"), function (campo) {
        var vacio = !campo.value.trim();
        var malEmail = campo.type === "email" && campo.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value);
        campo.closest(".campo").classList.toggle("invalido", vacio || malEmail);
        if (vacio || malEmail) faltan.push(campo);
      });
      if (faltan.length) {
        mostrar("Por favor completá nombre, un email válido y tu mensaje.", "error");
        faltan[0].focus();
        return;
      }

      var datos = Object.fromEntries(new FormData(form).entries());
      if (!datos.access_key || datos.access_key.indexOf("PEGAR") === 0) {
        mostrar("El formulario todavía no está configurado. Escribime por mail o WhatsApp.", "error");
        return;
      }
      datos.replyto = datos.email;
      datos.subject = "Nuevo mensaje de " + datos.nombre + " (" + datos.motivo + ") — emilcestrucchi.com.ar";

      form.classList.add("enviando");
      mostrar("Enviando…");

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos)
      })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (!r.success) throw new Error(r.message || "error");
          window.dataLayer.push({
            event: "contacto_enviado",
            formulario_motivo: datos.motivo,
            formulario_libro: datos.libro || "",
            formulario_pagina: datos.pagina
          });
          form.reset();
          mostrar("¡Gracias! Tu mensaje fue enviado. Te respondo a la brevedad.", "ok");
        })
        .catch(function () {
          window.dataLayer.push({ event: "contacto_error" });
          mostrar("No se pudo enviar el mensaje. Probá de nuevo o escribime por mail o WhatsApp.", "error");
        })
        .then(function () { form.classList.remove("enviando"); });
    });
  });
})();
