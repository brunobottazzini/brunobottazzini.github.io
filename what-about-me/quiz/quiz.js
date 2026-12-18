// The last answer changes the reflection only. A four-way tie is its own profile.
function workProfile(answers) {
  const count = [0, 0, 0, 0];
  for (const id of answers.slice(0, 4)) count[id]++;
  const high = Math.max(...count);
  if (high === 1) return -1;
  const hardest = answers[3];
  return count[hardest] === high ? hardest : count.indexOf(high);
}

function startQuiz() {
  const $ = sel => document.querySelector(sel);
  const c = quizCopy[document.documentElement.lang];
  const url = $('link[rel=canonical]').href;
  const answers = [];
  let step = -1;
  const choiceOrder = [
    [0, 1, 2, 3], [3, 0, 1, 2], [1, 2, 3, 0], [2, 3, 0, 1], [0, 1, 2, 3]
  ];

  function focusHeading(el) {
    el.focus({preventScroll: true});
    window.scrollTo(0, 0);
  }

  function display(next) {
    step = next;
    const finished = step === c.questions.length;
    $('#screen').hidden = finished;
    $('#outcome').hidden = !finished;
    $('#intro').hidden = step !== -1;
    $('#play').hidden = step < 0 || finished;
    $('#screen').classList.toggle('playing', step >= 0);
    // 9 a.m. on the opening spread, then one half-hour per page. 11 a.m. at question five.
    $('#hours').style.transform = 'rotate(' + (270 + Math.max(0, step) * 15) + 'deg)';
    $('#minutes').style.transform = 'rotate(' + (Math.max(0, step) * 180) + 'deg)';
    if (step === -1) return focusHeading($('#intro h1'));
    if (finished) {
      const [headline, reason, tip] = c.profiles[workProfile(answers)] || c.mixed;
      $('#headline').textContent = headline;
      $('#reason').textContent = reason;
      $('#tip').textContent = tip;
      $('#reflection').textContent = c.ends[answers[4]];
      $('#notice').textContent = c.only;
      $('#manual').hidden = true;
      $('details').open = false;
      return focusHeading($('#headline'));
    }
    const row = c.questions[step];
    $('#question').textContent = row[0];
    $('#counter').textContent = c.step + ' ' + (step + 1) + ' / ' + c.questions.length;
    document.querySelectorAll('.track b').forEach((el, i) => el.classList.toggle('on',i <= step));
    const choices = $('#choices');
    choices.replaceChildren();
    for (const [pos, id] of choiceOrder[step].entries()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.letter = 'ABCD'[pos];
      btn.textContent = row[id + 1];
      if (answers[step] === id) btn.setAttribute('aria-pressed','true');
      btn.addEventListener('click', event => {
        if (event.detail > 1) return;
        answers[step] = id;
        display(step + 1);
      });
      choices.append(btn);
    }
    focusHeading($('#question'));
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      $('#notice').textContent = c.done;
      $('#manual').hidden = true;
    } catch {
      const field = $('#manual');
      field.value = url;
      field.hidden = false;
      field.focus();
      field.select();
    }
  }

  const share = $('#share');
  if (navigator.share) {
    share.onclick = async () => {
      try { await navigator.share({title: c.title, url}); }
      catch (err) { if (err.name !== 'AbortError') await copyLink(); }
    };
    $('#copy').onclick = copyLink;
  } else {
    share.textContent = c.copy;
    share.onclick = copyLink;
    $('#copy').hidden = true;
  }
  $('#retry').onclick = () => { answers.length = 0; display(-1); };
  $('.back').onclick = () => display(step - 1);
  $('#start').onclick = () => display(0);
  $('#start').hidden = false;
}

if (typeof document !== 'undefined') startQuiz();
