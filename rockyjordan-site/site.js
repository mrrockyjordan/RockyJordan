document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;document.querySelectorAll('.track').forEach(t=>{t.hidden=filter!=='all'&&t.dataset.mood!==filter;if(!t.hidden)count++});document.getElementById('filter-status').textContent=`Showing ${count} tracks`;}));
const lyricText=document.getElementById('lyric-text');
if(lyricText){
 const originalLyric=lyricText.innerHTML;
 const meaningLyric="“The girl next door now has two kids.<br><em>And they both call me ‘uncle’ now.<br>When did that happen?</em>”";
 const languageButtons=document.querySelectorAll('[data-language]');
 languageButtons.forEach(button=>button.addEventListener('click',()=>{
  languageButtons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  lyricText.innerHTML=button.dataset.language==='original'?originalLyric:meaningLyric;
 }));
}
