(() => {
  const byId = id => document.getElementById(id);
  const choices = byId('scelte');
  const decision = byId('esito');
  const feedback = byId('risposta');
  function review(approved) {
    feedback.textContent = approved
      ? 'Hai approvato. Il cliente perde due giorni.'
      : 'Hai fermato la modifica in tempo.';
    decision.classList.toggle('lost', approved);
    choices.hidden = true;
    decision.hidden = false;
    feedback.focus({ preventScroll: true });
    decision.scrollIntoView({ block: 'nearest' });
  }
  byId('approva').onclick = () => review(true);
  byId('ferma').onclick = () => review(false);
  byId('riprova').onclick = () => {
    decision.hidden = true;
    choices.hidden = false;
    byId('approva').focus({ preventScroll: true });
    byId('demo').scrollIntoView();
  };
  choices.hidden = false;

  const fields = [...document.querySelectorAll('.sheet input')];
  const example = byId('esempio');
  const clear = byId('svuota');
  const message = byId('avviso');
  function refresh() {
    const empty = fields.every(input => !input.value.trim());
    example.hidden = !fields.some(input => !input.value.trim());
    clear.hidden = empty;
    message.textContent = '';
  }
  fields.forEach(input => input.addEventListener('input', refresh));
  example.onclick = () => {
    for (const field of fields) if (!field.value.trim()) field.value = field.placeholder;
    refresh();
    message.textContent = 'Ho completato i campi vuoti con esempi modificabili.';
    fields[0].focus();
  };
  clear.onclick = () => {
    if (!window.confirm('Vuoi cancellare le risposte dalla scheda?')) return;
    fields.forEach(input => { input.value = ''; });
    refresh();
    fields[0].focus();
  };
  byId('scarica').onclick = () => {
    const answers = fields.map(input => input.labels[0].textContent + '\n' +
      (input.value.trim() || '___________________________________'));
    const content = ['La prima prova con un agente', ...answers,
      'Scheda ispirata a «Quando il codice si scrive da solo» di Bruno Bottazzini',
      'https://brunobottazzini.github.io/quando-il-codice-si-scrive-da-solo/#piano'].join('\n\n');
    const file = new Blob(['\ufeff', content, '\n'], {type: 'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'prima-prova-con-un-agente.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    message.textContent = 'Download richiesto. Puoi continuare a modificare la scheda.';
  };
  refresh();
  byId('strumenti').hidden = false;
})();
