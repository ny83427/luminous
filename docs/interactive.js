const viewerDialog = document.getElementById('viewer-explanation');
document.getElementById('viewer-info').addEventListener('click', () => viewerDialog.showModal());
document.getElementById('viewer-close').addEventListener('click', () => viewerDialog.close());
const fullscreenButton = document.getElementById('viewer-fullscreen');
if (!document.documentElement.requestFullscreen) fullscreenButton.hidden = true;
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (_) { fullscreenButton.textContent = 'Full screen unavailable'; }
});
document.addEventListener('fullscreenchange', () => {
  fullscreenButton.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
});
