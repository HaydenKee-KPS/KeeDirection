// Kee Direction shared site script (used by every page except /purpose-built/).
// ===== Paste your real links in the LINKS object below =====
// Any link left as "" keeps the button's own fallback link.
  // ===== Paste your real links here =====
  const LINKS = {
    clarity:   "https://calendly.com/kps-hayden/30min",
    sprint:    "",
    resume:    "",
    interview: "",
    money:     "",
    bundle:    "",
    guide:     "/5-decisions.pdf"  // the PDF file name in your GitHub repo
  };
  document.querySelectorAll('[data-link]').forEach(el => {
    const url = LINKS[el.dataset.link];
    if (url) {
      el.href = url;
      if (/^https?:/.test(url)) { el.target = "_blank"; el.rel = "noopener"; }
    }
  });
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'))
  );

  // ===== Free guide sign-up =====
  // Get a free access key at web3forms.com (enter kps.hayden@gmail.com) and paste it here.
  const FORM_KEY = "c305469e-3328-4e57-bbed-0fdab8935b03";
  const gm = document.getElementById('guideModal');
  const gForm = document.getElementById('guideForm');
  const gDone = document.getElementById('guideDone');
  const gErr = document.getElementById('gmErr');
  document.getElementById('gmDownload').href = LINKS.guide || '/5-decisions.pdf';
  const openGuide = e => { if (e) e.preventDefault(); gm.classList.add('open'); setTimeout(()=>document.getElementById('gmName').focus(),50); };
  const closeGuide = () => gm.classList.remove('open');
  document.querySelectorAll('[data-open-guide]').forEach(b => b.addEventListener('click', openGuide));
  document.querySelectorAll('[data-close-guide]').forEach(b => b.addEventListener('click', closeGuide));
  gm.addEventListener('click', e => { if (e.target === gm) closeGuide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGuide(); });
  gForm.addEventListener('submit', async e => {
    e.preventDefault();
    gErr.style.display = 'none';
    if (!gForm.checkValidity()) { gErr.textContent = 'Please enter your first name and a valid email.'; gErr.style.display = 'block'; return; }
    const btn = gForm.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Sending...';
    const data = Object.fromEntries(new FormData(gForm));
    try {
      if (FORM_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: {'Content-Type':'application/json','Accept':'application/json'},
          body: JSON.stringify({ access_key: FORM_KEY, subject: 'New free guide download: ' + data.name, from_name: 'Kee Direction website', ...data })
        });
        const out = await res.json();
        if (!out.success) throw new Error(out.message || 'Failed');
      } else {
        console.warn('FORM_KEY is empty: sign-ups are not being emailed yet.');
      }
      gForm.style.display = 'none'; gDone.style.display = 'block';
    } catch (err) {
      gErr.textContent = 'Something went wrong. Please try again.'; gErr.style.display = 'block';
      btn.disabled = false; btn.textContent = 'Send Me the Guide →';
    }
  });
