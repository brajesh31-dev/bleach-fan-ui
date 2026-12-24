/* Actual same-origin embedding sample for Archive Exhibit Poster. */
'use strict';
/** @type {import('../types/component').ExampleScenario | null} */
let scenario = null;
const frame = document.getElementById('component');
const run = document.getElementById('run');
const result = document.getElementById('result');
let ready = false;
function announce(text, pass) {
  result.textContent = text;
  if (typeof pass === 'boolean') result.dataset.pass = String(pass);
  else delete result.dataset.pass;
}
function updateReady() {
  run.disabled = !ready || !scenario;
  if (!run.disabled) announce('Ready: run the local example once, then reload.');
}
function panelReady() {
  try { ready = !!frame.contentDocument?.querySelector('#summary'); }
  catch { ready = false; }
  updateReady();
}
frame.addEventListener('load', panelReady);
document.getElementById('reload').addEventListener('click', () => {
  ready = false; run.disabled = true; announce('Reloading panel…'); frame.contentWindow.location.reload();
});
async function getFixture() {
  try {
    const response = await fetch('scenario.json', { credentials: 'same-origin' });
    if (!response.ok) throw new Error('Fixture could not be loaded.');
    scenario = await response.json(); updateReady();
  } catch (error) { announce('Use a local static HTTP server for this example: ' + error.message, false); }
}
run.addEventListener('click', () => {
  run.disabled = true;
  try {
    const doc = frame.contentDocument;
    for (const action of scenario.actions) {
      const element = doc.querySelector(action.selector);
      if (!element || element.disabled) throw new Error('Target unavailable: ' + action.selector);
      if (action.kind === 'click') element.click();
      else if (action.kind === 'value') {
        element.value = action.value;
        element.dispatchEvent(new frame.contentWindow.Event('input', { bubbles: true }));
        element.dispatchEvent(new frame.contentWindow.Event('change', { bubbles: true }));
      } else throw new Error('Unknown action');
    }
    const actual = doc.querySelector(scenario.expected.selector)?.textContent.trim() ?? '';
    const pass = actual === scenario.expected.text;
    announce((pass ? 'PASS: ' : 'Unexpected: ') + actual + (pass ? '' : '; expected ' + scenario.expected.text), pass);
  } catch (error) { announce(error.message, false); }
});
panelReady(); getFixture();
