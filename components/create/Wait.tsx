import { Bar } from "./Bar";

/** The empty studio, for the moment before the address and the saved details have been read. */
export const Wait = () => (
  <>
    <Bar step="template" chosen={false} ready={false} />
    <div className="studio-body">
      <div className="work" />
      <div className="stage">
        <div className="stage-in" />
      </div>
    </div>
  </>
);
