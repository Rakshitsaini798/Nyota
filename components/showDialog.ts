/**
 * Opens a dialog with the focus on the dialog itself. Its first button would otherwise get the focus,
 * and Safari draws the keyboard's ring around it even after a tap. The Tab key still goes to that button first.
 */
export function showDialog(el: HTMLDialogElement | null) {
  if (!el || el.open) return;
  el.tabIndex = -1;
  el.showModal();
  el.focus({ preventScroll: true });
}
