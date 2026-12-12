document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     Utilidad general: mensajes de estado accesibles (role="status")
     H1 Visibilidad del estado del sistema
     ======================================================================== */
  function showStatus(bannerId, message, isLarge = false) {
    const banner = document.getElementById(bannerId);
    if (!banner) return;
    banner.textContent = message;
    banner.classList.add("visible");
    banner.classList.toggle("large-confirm", isLarge);
  }

  /* ========================================================================
     Navegación superior entre las 3 pantallas (sin recargar)
     H4 Consistencia y estándares
     ======================================================================== */
  const segmentButtons = document.querySelectorAll(".segment-btn");
  const screens = document.querySelectorAll(".phone-screen");

  segmentButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");

      segmentButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      screens.forEach((screen) => {
        const isTarget = screen.id === targetId;
        screen.classList.toggle("active", isTarget);
        screen.hidden = !isTarget;
      });
    });
  });

  /* ========================================================================
     Botones "Postular" en todas las pantallas
     H5 Prevención de errores: evita envíos duplicados al desactivar el botón
     ======================================================================== */
  const applyButtons = document.querySelectorAll(".btn-apply");
  applyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      btn.textContent = "Postulación enviada ✓";
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    });
  });

  /* ========================================================================
     Menús inferiores y botones de navegación demostrativa
     H1 Visibilidad del estado del sistema
     ======================================================================== */
  const demoNavButtons = document.querySelectorAll(".demo-nav-btn");
  demoNavButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const parentScreen = btn.closest(".phone-screen");
      if (!parentScreen) return;

      const statusBanner = parentScreen.querySelector(".feedback-banner");
      if (!statusBanner) return;

      const customMsg = btn.getAttribute("data-msg") || "Sección de demostración";
      showStatus(statusBanner.id, customMsg, false);
    });
  });

  /* ========================================================================
     PANTALLA 1: Estudiantes y recién egresados
     ======================================================================== */
  // Interacción ♡: se rellena y muestra confirmación
  const heartBtn = document.getElementById("btn-save-heart");
  const savedCountSpan = document.getElementById("saved-count");

  if (heartBtn && savedCountSpan) {
    heartBtn.addEventListener("click", () => {
      const isSaved = heartBtn.classList.toggle("saved");
      heartBtn.textContent = isSaved ? "♥" : "♡";
      heartBtn.setAttribute("aria-pressed", String(isSaved));
      heartBtn.setAttribute("aria-label", isSaved ? "Quitar de guardados" : "Guardar oferta");

      if (isSaved) {
        savedCountSpan.textContent = "4";
        showStatus("status-estudiantes", "Guardada, te avisaremos 2 días antes");
      } else {
        savedCountSpan.textContent = "3";
        showStatus("status-estudiantes", "Oferta quitada de guardados");
      }
    });
  }

  // Interacción "Ver más…": despliega u oculta requisitos
  // H8 Diseño estético y minimalista (revelación progresiva)
  const verMasBtn = document.getElementById("btn-ver-mas");
  const detailsBox = document.getElementById("more-details-1");

  if (verMasBtn && detailsBox) {
    verMasBtn.addEventListener("click", () => {
      const isHidden = detailsBox.hidden;
      detailsBox.hidden = !isHidden;
      verMasBtn.setAttribute("aria-expanded", String(isHidden));
      verMasBtn.textContent = isHidden ? "Ver menos…" : "Ver más…";
    });
  }

  // Interacción Chip "Excel para análisis"
  // H2 Relación entre el sistema y el mundo real
  const chipExcelBtn = document.getElementById("btn-chip-excel");
  if (chipExcelBtn) {
    chipExcelBtn.addEventListener("click", () => {
      chipExcelBtn.classList.toggle("selected");
      showStatus(
        "status-estudiantes",
        "Te lo sugerimos porque las ofertas de datos piden Excel"
      );
    });
  }

  /* ========================================================================
     PANTALLA 2: Profesionales que quieren cambiar de sector
     ======================================================================== */
  // Chips de sectores IA
  const sectorChips = document.querySelectorAll(".sector-chip");
  sectorChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      sectorChips.forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      const sectorName = chip.getAttribute("data-sector");
      showStatus("status-profesionales", `Sector seleccionado: ${sectorName}`);
    });
  });

  // Panel "Ajustar mis criterios" y botón "Aplicar"
  // H7 Flexibilidad y eficiencia de uso
  const toggleCriteriaBtn = document.getElementById("btn-toggle-criteria");
  const criteriaPanel = document.getElementById("criteria-panel");
  const minSalaryInput = document.getElementById("input-min-salary");
  const modalitySelect = document.getElementById("select-modality");
  const compareCols = document.querySelectorAll(".compare-col");

  if (toggleCriteriaBtn && criteriaPanel) {
    toggleCriteriaBtn.addEventListener("click", () => {
      const willOpen = criteriaPanel.hidden;
      criteriaPanel.hidden = !willOpen;
      toggleCriteriaBtn.setAttribute("aria-expanded", String(willOpen));
    });

    criteriaPanel.addEventListener("submit", (event) => {
      event.preventDefault();
      const minSalary = Number(minSalaryInput.value) || 0;
      const selectedModality = modalitySelect.value;
      let matchCount = 0;

      compareCols.forEach((col) => {
        const offerSalary = Number(col.getAttribute("data-salary"));
        const offerModality = col.getAttribute("data-modality");

        const passesSalary = offerSalary >= minSalary;
        const passesModality =
          selectedModality === "Todas" || offerModality === selectedModality;

        const matches = passesSalary && passesModality;
        col.classList.toggle("filtered-out", !matches);
        if (matches) matchCount += 1;
      });

      criteriaPanel.hidden = true;
      toggleCriteriaBtn.setAttribute("aria-expanded", "false");
      showStatus(
        "status-profesionales",
        `Criterios aplicados: ${matchCount} oferta(s) cumplen con S/ ${minSalary} y modalidad ${selectedModality}.`
      );
    });
  }

  /* ========================================================================
     PANTALLA 3: Personas con poca experiencia digital o dificultades visuales
     ======================================================================== */
  // Botón "A+": aumenta el tamaño de letra de Pantalla 3; segundo clic restablece
  // H7 Flexibilidad y eficiencia de uso
  const fontPlusBtn = document.getElementById("btn-font-plus");
  const accessibleScreen = document.getElementById("screen-accesible");
  let isFontEnlarged = false;

  if (fontPlusBtn && accessibleScreen) {
    fontPlusBtn.addEventListener("click", () => {
      isFontEnlarged = !isFontEnlarged;
      accessibleScreen.style.fontSize = isFontEnlarged ? "22px" : "18px";
      fontPlusBtn.setAttribute("aria-pressed", String(isFontEnlarged));
      fontPlusBtn.textContent = isFontEnlarged ? "A-" : "A+";
      showStatus(
        "status-accesible",
        isFontEnlarged
          ? "Tamaño de letra aumentado."
          : "Tamaño de letra restablecido (18 px)."
      );
    });
  }

  // Botón de ayuda (?): explicación en lenguaje simple
  // H10 Ayuda y documentación
  const helpOfferBtn = document.getElementById("btn-help-offer");
  const simpleHelpBox = document.getElementById("simple-help-box");

  if (helpOfferBtn && simpleHelpBox) {
    helpOfferBtn.addEventListener("click", () => {
      const willShow = simpleHelpBox.hidden;
      simpleHelpBox.hidden = !willShow;
      helpOfferBtn.setAttribute("aria-expanded", String(willShow));
    });
  }

  // Botón "Sí, enviar": muestra mensaje grande y avanza la línea de tiempo
  // H1 Visibilidad del estado del sistema
  const voiceYesBtn = document.getElementById("btn-voice-yes");
  const stepEntrevista = document.getElementById("step-entrevista");
  const stepLabel = document.getElementById("step-label");
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = document.querySelector(".progress-track");

  if (voiceYesBtn) {
    voiceYesBtn.addEventListener("click", () => {
      showStatus("status-accesible", "Tu postulación fue enviada", true);

      if (stepEntrevista) {
        stepEntrevista.classList.add("completed");
      }
      if (stepLabel && progressFill && progressTrack) {
        stepLabel.textContent = "Paso 3 de 4: postulación enviada";
        progressFill.style.width = "75%";
        progressTrack.setAttribute("aria-valuenow", "75");
      }

      voiceYesBtn.disabled = true;
      voiceYesBtn.textContent = "Enviada ✓";
    });
  }

  // Botón "Cambiar": muestra aviso de revisión
  // H3 Control y libertad del usuario
  const voiceChangeBtn = document.getElementById("btn-voice-change");
  if (voiceChangeBtn) {
    voiceChangeBtn.addEventListener("click", () => {
      showStatus("status-accesible", "Puedes revisar y corregir tus datos", false);
    });
  }

  // Enlace "Volver al modo manual": oculta el asistente de voz
  // H3 Control y libertad del usuario
  const manualModeBtn = document.getElementById("btn-manual-mode");
  const voiceAssistantBox = document.getElementById("voice-assistant-box");

  if (manualModeBtn && voiceAssistantBox) {
    manualModeBtn.addEventListener("click", () => {
      voiceAssistantBox.hidden = true;
      manualModeBtn.hidden = true;
      showStatus("status-accesible", "Asistente de voz oculto. Modo manual activo.", false);
    });
  }
});