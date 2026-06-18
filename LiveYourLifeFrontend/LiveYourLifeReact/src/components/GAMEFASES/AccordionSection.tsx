import React, { useState } from "react";
import "../../css/components-css/GAMEFASES/AccordionSection.css";

type Props = {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

const AccordionSection = ({ title, defaultOpen = false, children }: Props) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className={`acc ${open ? "open" : ""}`}>
      <button className="accHeader" type="button" onClick={() => setOpen(!open)}>
        <span className="accTitle">{title}</span>
        <span className="accChevron">⌄</span>
      </button>

      {open && <div className="accBody">{children}</div>}
    </section>
  );
};

export default AccordionSection;
