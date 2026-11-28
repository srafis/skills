// EXAMPLE ONLY. Replace this file and timeline.json with the approved story and measured word times.
// Braces isolate identifiers: src files share one module after concatenation.
{
  const s = shot(0, 4.5, 'example-workflow', LS('arrive'));
  const c = cam(s);
  menuBar(s, { app:'Outlook' });
  const headline = el('div', 'mid abs', s); place(headline, 960, 175);
  wordsIn(words(headline, 'Documents *arrive.'), ['Documents', 'arrive'].map(w => W('arrive',w)));
  const rows = [['EX','Example Co','Documents for review','The statement is attached.','9:12 AM',1]];
  const app = outlook(c, 1480, 560, { rows, sel:-1, read:'<h3>Documents for review</h3><p>Here is the statement for your review.</p><div class="attach" style="margin-top:24px"><span class="pdfi">PDF</span><div>Example_statement.pdf<small>218 KB · Fictional demonstration data</small></div></div>' });
  place(app, 960, 555);
  enter(app, 0.05, { y:600 }, 0.7); // Meaningful visible motion within the first half-second.
  const arrival = W('arrive','arrive'), opened = 1.85;
  const row = app.querySelector('.r'), reading = app.querySelector('.read');
  tl.set(row, { opacity:0 }, 0);
  tl.to(row, { opacity:1, duration:.18 }, arrival);
  cue(arrival, 'outlook', 0.55);
  tl.set(reading, { opacity:0 }, 0);
  tl.to(reading, { opacity:1, duration:.2 }, opened);
  const target = ptIn(row,app), pointer = pcur(app,{label:'You',W:1480,H:560});
  pointer.show(1.1,target.x+240,target.y+180).go(1.35,target.x,target.y,.45).click(opened,.25).hide(2.1);
  // The unread flag and selection are derived from time for backward seeks.
  const unreadCount = app.querySelector('.nav .on span');
  per.push(t => {
    row.classList.toggle('un',t<opened); row.classList.toggle('sel',t>=opened);
    unreadCount.textContent = t>=arrival && t<opened ? '1' : '0';
  });
  // Text stays steady during reading; purposeful content changes carry the scene.
  out(headline, 1.7, 0.3);
  const next = el('div', 'mid abs', s); place(next, 960, 915);
  wordsIn(words(next, 'Your team *decides.'), ['Your','team','decides'].map(w => W('decide',w)));
  out([app,next], 3.8, 0.4);
  const closing = shot(4.2, END, 'sign-off', LS('build'));
  sifarsOutro(closing, 'build');
}
