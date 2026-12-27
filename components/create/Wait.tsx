/**
 * The page as it is sent, before the address and what this tab remembers have been read. Nothing is shown yet,
 * and it is as tall as the window, so the footer never jumps. Someone who comes without a template and has
 * nothing to go on with is sent to the templates here already, before the page can be seen.
 */
export const Wait = () => (
  <div className="studio-body studio-wait">
    <script
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: "if(!new URLSearchParams(location.search).get('template')&&!sessionStorage.getItem('nyota-create'))location.replace('/templates?to=begin')" }}
    />
  </div>
);
