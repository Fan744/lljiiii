// app.js
document.addEventListener('DOMContentLoaded', () => {
  // Tab handling
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.content');
  function activateTab(name){
    tabs.forEach(t => t.classList.toggle('active', t.textContent.trim().toLowerCase() === name));
    contents.forEach(c => c.classList.toggle('active', c.id === name));
  }
  tabs.forEach(t => t.addEventListener('click', () => activateTab(t.textContent.trim().toLowerCase())));

  // Search/filter
  const searchInput = document.getElementById('searchInput');
  const noResultsEl = document.getElementById('noResults');

  window.filterContent = function(){
    const q = (searchInput.value || '').trim().toLowerCase();
    const lists = document.querySelectorAll('.video-list, .pdf-list, .other-list');
    let found = 0;
    lists.forEach(list => {
      const items = Array.from(list.querySelectorAll('a'));
      items.forEach(a => {
        const text = (a.textContent || a.innerText || '').toLowerCase();
        const match = q === '' || text.indexOf(q) !== -1;
        a.parentElement.style.display = match ? '' : 'none';
        if (match) found++;
      });
    });
    noResultsEl.style.display = found ? 'none' : 'block';
  };

  // datetime (Asia/Kolkata)
  const dtEl = document.getElementById('datetime');
  function updateDt(){
    try{
      const now = new Date();
      // create locale string for Asia/Kolkata
      const opts = { weekday:'long', day:'2-digit', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true, timeZone:'Asia/Kolkata' };
      dtEl.textContent = '📅 ' + new Intl.DateTimeFormat('en-GB', opts).format(now);
    }catch(e){
      dtEl.textContent = new Date().toLocaleString();
    }
  }
  updateDt();
  setInterval(updateDt, 1000);

  // Video playback logic
  const playerWrap = document.getElementById('video-player');
  const videoEl = document.getElementById('engineer-babu-player');
  const downloadLink = document.getElementById('download-link');

  window.playVideo = function(src){
    // show player
    playerWrap.style.display = 'block';
    // remove existing sources
    while(videoEl.firstChild) videoEl.removeChild(videoEl.firstChild);
    // create source
    const source = document.createElement('source');
    source.src = src;
    // attempt to infer mime for HLS
    if (src.includes('.m3u8')) source.type = 'application/x-mpegURL';
    else source.type = 'video/mp4';
    videoEl.appendChild(source);
    videoEl.load();
    // auto play if allowed
    videoEl.play().catch(()=>{ /* autoplay blocked */ });
    // update download link
    downloadLink.href = src;
    downloadLink.setAttribute('data-src', src);
    downloadLink.addEventListener('click', (e) => {
      // allow default download for same-origin; else open in new tab
      if (!src.startsWith(window.location.origin)){
        e.preventDefault();
        window.open(src, '_blank');
      }
    }, { once:true });
    // scroll into view
    videoEl.scrollIntoView({behavior:'smooth', block:'center'});
  };

  // copy short link helper (if you will have buttons)
  window.copyToClipboard = async function(text){
    try{
      await navigator.clipboard.writeText(text);
      alert('Link copied to clipboard ✅');
    }catch(e){
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); ta.remove();
      alert('Link copied to clipboard ✅');
    }
  };

  // initialize default tab
  activateTab('videos');
});
