(function () {
	var d = document.getElementById('mpre'), h = document.documentElement;
	if (!d || !d.showModal) { h.classList.remove('mpre-attend'); return; }
	var $ = function (s) { return d.querySelector(s); }, v = $('video'), fr = $('.mpre-frise'), st = JSON.parse(d.dataset.textes || '[]'), prev = null,
		calme = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
	function memo() { try { (d.dataset.frequence === 'unefois' ? localStorage : sessionStorage).setItem('mpre', '1'); } catch (e) {} }
	function mm(x) { x = Math.max(0, Math.ceil(x)); return Math.floor(x / 60) + ':' + ('0' + x % 60).slice(-2); }
	function etat() {
		$('.mpre-pause').textContent = v.ended ? 'Revoir' : v.paused ? 'Lire' : 'Pause'; $('.mpre-lire').hidden = !v.paused || v.ended; $('.mpre-fin').hidden = !v.ended;  $('.mpre-passer').hidden = v.ended;
		$('.mpre-son').textContent = v.muted ? 'Activer le son' : 'Couper le son'; $('.mpre-son').setAttribute('aria-pressed', !v.muted);
	}
	function temps() {
		var t = v.currentTime, D = v.duration || 120, x = '';
		fr.value = 1000 * t / D; fr.style.setProperty('--p', t / D); fr.setAttribute('aria-valuetext', mm(t) + ' sur ' + mm(D)); $('.mpre-temps').textContent = mm(t) + ' / ' + mm(D);
		st.forEach(function (s) { if (t >= s[0] - .05) { x = s[1]; } }); if ($('.mpre-texte').textContent !== x) { $('.mpre-texte').textContent = x; }
	}
	function lire() { var p = v.play(); if (p) { p.catch(etat); } }
	function bascule() { v.paused || v.ended ? lire() : v.pause(); }
	function ouvre(son) {
		prev = document.activeElement; h.classList.remove('mpre-attend'); if (!d.open) { d.showModal(); } h.style.overflow = 'hidden';
		v.muted = !son; if (v.readyState) { v.currentTime = 0; } temps(); etat(); d.tabIndex = -1; d.focus({ preventScroll: true }); if (son || !calme) { lire(); }
	}
	function ferme() { if (d.open) { d.close(); } }
	['play', 'pause', 'ended', 'volumechange', 'seeked'].forEach(function (e) { v.addEventListener(e, etat); });
	v.addEventListener('timeupdate', temps); v.addEventListener('loadedmetadata', temps);
	v.addEventListener('error', function () { $('.mpre-texte').textContent = 'La vidéo ne se charge pas. Vous pouvez entrer sur le site.'; $('.mpre-texte').classList.add('montre'); $('.mpre-lire').hidden = true; $('.mpre-fin').hidden = false; });
	v.onclick = $('.mpre-lire').onclick = $('.mpre-pause').onclick = bascule;
	$('.mpre-son').onclick = function () { v.muted = !v.muted; if (!v.muted && v.currentTime < 12) { v.currentTime = 0; } if (!v.muted) { lire(); } };
	fr.oninput = function () { if (v.duration) { v.currentTime = fr.value / 1000 * v.duration; temps(); } };
	$('.mpre-passer').onclick = $('.mpre-entrer').onclick = ferme;
	d.addEventListener('close', function () { v.pause(); h.style.overflow = ''; memo(); if (location.hash === '#visite') { history.replaceState(null, '', location.pathname + location.search); } if (prev && prev.id === 'mpre-revoir') { prev.focus(); } });
	d.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', memo); });
	var r = document.getElementById('mpre-revoir'); if (r) { r.onclick = function () { ouvre(true); }; }
	window.addEventListener('hashchange', function () { if (location.hash === '#visite') { ouvre(false); } });
	if (h.classList.contains('mpre-attend')) { ouvre(false); }
})();
