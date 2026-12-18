// Costante richiesta con valore segnaposto
const WEBHOOK_URL = 'https://leo07itsar.app.n8n.cloud/webhook-test/31491fac-af5f-49e6-ade7-1665ab24b711';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('waitlist-form');
  const submitBtn = document.getElementById('submit-btn');
  const confirmationPanel = document.getElementById('confirmation-panel');
  const errorMessage = document.getElementById('form-error');
  const messaggioTextarea = document.getElementById('messaggio');
  const charCounter = document.getElementById('char-counter');

  // Conteggio caratteri per il campo messaggio (massimo 300)
  if (messaggioTextarea && charCounter) {
    messaggioTextarea.addEventListener('input', () => {
      const currentLength = messaggioTextarea.value.length;
      charCounter.textContent = `${currentLength} / 300`;
    });
  }

  // Gestione invio del modulo
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Controllo validità dei campi obbligatori
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Verifica del segnaposto WEBHOOK_URL
      if (WEBHOOK_URL === 'INCOLLA_QUI_L_INDIRIZZO_DI_PRODUZIONE_DEL_WEBHOOK' || !WEBHOOK_URL) {
        alert("Attenzione: l'indirizzo del webhook non è stato ancora configurato. Sostituisci il segnaposto nella costante WEBHOOK_URL.");
        return;
      }

      // Preparazione dell'invio
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Invio in corso...';
      errorMessage.classList.add('hidden');

      try {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          body: new URLSearchParams(new FormData(form))
        });

        if (response.ok) {
          // Risposta positiva: nasconde il form e mostra la conferma
          form.classList.add('hidden');
          confirmationPanel.classList.remove('hidden');
        } else {
          // Risposta fallita dal server
          throw new Error(`Errore di rete: ${response.status}`);
        }
      } catch (err) {
        // Gestione errore: mostra il messaggio e riabilita il pulsante
        errorMessage.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }
});
