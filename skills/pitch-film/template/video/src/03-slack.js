// Slack icons and full light-theme window extracted from the quality-bar film.
const ICON = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>', dm: '<svg viewBox="0 0 24 24"><path d="M5 5h14v10H9l-4 4z"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4"/></svg>', file: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v4h4"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/></svg>',
  b: '<b>B</b>', i: '<i style="font-family:serif">I</i>', u: '<u>U</u>', s: '<s>S</s>', link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>', code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 14a4 4 0 0 0 6 0M9 10h.01M15 10h.01"/></svg>',
  at: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.3 6.7"/></svg>',
  vid: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3"/></svg>', mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
};
// Fictional content is passed by the scene. Returned selectors match the source engine.
const slackWin = (parent, { workspace = 'Your firm', channel = 'client-preparation', prompt = 'Prepare Example Co for review.', colleague = 'Reviewer', agent = 'Agent', agentAvatar = '/assets/dot-avatar.png', note = 'Please prepare the documents for review.' } = {}) => el('div', 'mw slack abs', parent, `
  <div class="tb"><div class="lights"><i></i><i></i><i></i></div><div class="srch">Search ${workspace}</div></div>
  <div class="mainx">
    <div class="rail"><span class="ws">${workspace.split(/\s+/).map(w=>w[0]).join('').slice(0,2)}</span><div><span class="ri on">${ICON.home}</span>Home</div><div><span class="ri">${ICON.dm}</span>DMs</div><div><span class="ri">${ICON.bell}</span>Activity</div><div><span class="ri">${ICON.file}</span>Files</div><div><span class="ri">${ICON.more}</span>More</div></div>
    <div class="side"><div class="wsn">${workspace}${SCHEV}</div><div class="it">${ICON.dm.replace('<svg', '<svg style="width:18px;stroke:currentColor;fill:none;stroke-width:2"')}Threads</div><div class="it">Huddles</div><div class="it">Saved</div>
      <div class="sec">Channels</div><div class="it on">${LOCK(16)}${channel}</div><div class="it"><i class="ch">#</i>general</div><div class="it"><i class="ch">#</i>clients</div><div class="it"><i class="ch">#</i>month-end</div>
      <div class="sec">Direct messages</div><div class="it"><span style="width:22px;height:22px;border-radius:5px;background:${AV.EX};color:#fff;font:900 12px/22px Lato;text-align:center">${colleague[0]}</span>${colleague}</div><div class="it"><span style="width:22px;height:22px;border-radius:5px;background:#e8912d;color:#fff;font:900 12px/22px Lato;text-align:center">Y</span>You</div>
      <div class="sec">Apps</div><div class="it"><img src="${agentAvatar}">${agent}</div></div>
    <div class="pane" style="position:relative">
      <div class="hd">${LOCK(18)}${channel}</div>
      <div class="tabs"><span class="on">Messages</span><span>Add canvas</span><span>+</span></div>
      <div class="msgs">
        <div class="sm"><div class="a" style="background:${AV.EX}">${colleague[0]}</div><div><div class="n">${colleague}<small>8:47 AM</small></div><div class="t">${note}</div></div></div>
        <div class="sm posted" style="opacity:0"><div class="a" style="background:${AV.YO}">Y</div><div><div class="n">You<small>9:14 AM</small></div><div class="t"><span class="at">@${agent.toLowerCase()}</span> ${prompt}</div><div class="rep" style="opacity:0"><img src="${agentAvatar}">1 reply</div></div></div>
      </div>
      <div class="compose"><div class="fmt">${['b', 'i', 'u', 's', 'link', 'list', 'code'].map((k) => `<span>${ICON[k]}</span>`).join('')}</div>
        <div class="txt"><span class="ph">Message ${LOCK(14)}${channel}</span><span class="typed"></span><span class="caret" style="opacity:0"></span></div>
        <div class="bot"><span class="pl">${ICON.plus}</span><span>Aa</span>${ICON.smile}${ICON.at}${ICON.vid}${ICON.mic}<span class="send"><svg viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg></span></div></div>
      <div class="thread" style="opacity:0"><div class="th">Thread<small>${LOCK(13)}${channel}</small></div><div class="tb2">
        <div class="sm"><div class="a" style="background:${AV.YO}">Y</div><div><div class="n">You<small>9:14 AM</small></div><div class="t"><span class="at">@${agent.toLowerCase()}</span> ${prompt}</div></div></div>
        <div class="cnt">1 reply</div>
        <div class="sm dotrep"><div class="a"><img src="${agentAvatar}"></div><div><div class="n">${agent.toLowerCase()}<em>AGENT</em><small>9:14 AM</small></div>
          <div class="work"><span class="spin"></span><span class="step">Working on it…</span></div></div></div>
      </div></div>
    </div>
  </div>`);
