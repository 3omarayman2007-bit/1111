(function () {
  var envelope = document.getElementById('envelope');
  var page = document.getElementById('suratPage');
  var letterText = document.getElementById('letterText');

  var message = [
    'Malk,',
    '',
    'Sometimes I stop and think about how lucky I am that out of everyone in this world, I got to have you by my side. You became my favorite person, my calm in the noise, and the best part of every day. ♥',
    '',
    '— Always yours'
  ].join('\n');

  var opened = false;

  function open() {
    if (opened) return;
    opened = true;
    page.classList.add('open');
    envelope.classList.add('open');
    if (window.spawnConfetti) window.spawnConfetti(120);
    typeLetter();
  }

  function typeLetter() {
    var i = 0;
    letterText.innerHTML = '';

    function step() {
      if (i < message.length) {
        var ch = message[i];
        if (ch === '\n') {
          letterText.innerHTML += '<br>';
        } else {
          letterText.innerHTML += ch;
        }
        i++;
        setTimeout(step, 26);
      }
    }

    setTimeout(step, 250);
  }

  envelope.addEventListener('click', open);
  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
})();
