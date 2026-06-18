import { useState } from "react";
import infoIcon from "../assets/info.png";
import "../css/components-css/InfoBox.css";

type Props = {
  text: string;
  children: React.ReactNode;
};

const InfoBox = ({ text, children }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="infoWrap">
      <button className="infoBtn" type="button" onClick={() => setOpen(true)}>
        <img src={infoIcon} alt="info" />
      </button>

      {children}

      {open && (
        <div className="infoOverlay" onClick={() => setOpen(false)}>
          <div className="infoModal" onClick={(e) => e.stopPropagation()}>
            <p>{text}</p>
            <button className="infoClose" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoBox;
