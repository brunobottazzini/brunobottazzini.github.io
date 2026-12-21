(() => {
  const copy = document.documentElement.lang.startsWith('en') ? {
    approved: 'You approved the change. The customer loses two days.',
    stopped: 'You caught the mistake before it shipped.',
    filled: 'The empty fields now contain examples you can edit.',
    confirmClear: 'Clear all your answers from the worksheet?',
    title: 'Your first experiment with an AI agent',
    source: 'Adapted from “Who Decides What the Code Should Do?” by Bruno Bottazzini',
    anchor: '#worksheet',
    filename: 'first-ai-experiment.txt',
    downloaded: 'Download requested. You can keep editing the worksheet.'
  } : {
    approved: 'Hai approvato. Il cliente perde due giorni.',
    stopped: 'Hai fermato la modifica in tempo.',
    filled: 'Ho completato i campi vuoti con esempi modificabili.',
    confirmClear: 'Vuoi cancellare le risposte dalla scheda?',
    title: 'La prima prova con un agente',
    source: 'Scheda ispirata a «Quando il codice si scrive da solo» di Bruno Bottazzini',
    anchor: '#piano',
    filename: 'prima-prova-con-un-agente.txt',
    downloaded: 'Download richiesto. Puoi continuare a modificare la scheda.'
  };
  const byId = id => document.getElementById(id);
  const choices = byId('scelte');
  const decision = byId('esito');
  const feedback = byId('risposta');
  function review(approved) {
    feedback.textContent = approved ? copy.approved : copy.stopped;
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
    message.textContent = copy.filled;
    fields[0].focus();
  };
  clear.onclick = () => {
    if (!window.confirm(copy.confirmClear)) return;
    fields.forEach(input => { input.value = ''; });
    refresh();
    fields[0].focus();
  };
  byId('scarica').onclick = () => {
    const answers = fields.map(input => input.labels[0].textContent + '\n' +
      (input.value.trim() || '___________________________________'));
    const url = document.querySelector('link[rel="canonical"]').href + copy.anchor;
    const content = [copy.title, ...answers, copy.source, url].join('\n\n');
    const file = new Blob(['\ufeff', content, '\n'], {type: 'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = copy.filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    message.textContent = copy.downloaded;
  };
  refresh();
  byId('strumenti').hidden = false;
})();
