// src/components/CalculationSheetBox.tsx
import "../css/components-css/CalculationSheetBox.css";

type Props = {
  img?: string;
  variant: string;

  option: string;

  text: string;
  operator?: string;
  input?: string;
  value: string;
  onChange?: (v: string) => void;
  readOnly?: boolean;

  text2?: string;
  operator2?: string;
  input2?: string;
  value2?: string;
  onChange2?: (v: string) => void;
  readOnly2?: boolean;

  text3?: string;
  operator3?: string;
  input3?: string;
  value3?: string;
  onChange3?: (v: string) => void;
  readOnly3?: boolean;

  text4?: string;
  operator4?: string;
  input4?: string;
  value4?: string;
  onChange4?: (v: string) => void;
  readOnly4?: boolean;

  readOnlyAll?: boolean;
};

type LineProps = {
  label: string;
  operator?: string;
  placeholder?: string;
  value: string;
  onChange?: (v: string) => void;
  readOnly: boolean;
};

const Line = ({ label, operator, placeholder, value, onChange, readOnly }: LineProps) => {
  // Extra hard lock: zelfs als browser toch input events probeert te sturen
  const blockIfReadOnly = (e: React.SyntheticEvent<HTMLInputElement>) => {
    if (!readOnly) return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="csPair">
      <div className="csLabel">{label}</div>

      <div className="inputGroup">
        {operator && <div className="operator">{operator}</div>}
        <input
          className="input"
          type="text"
          placeholder={placeholder}
          value={readOnly && value === "" ? "0" : value}
          readOnly={readOnly}
          onBeforeInput={blockIfReadOnly}
          onPaste={blockIfReadOnly}
          onKeyDown={(e) => {
            if (!readOnly) return;
            // laat navigatie toe
            const allowed = ["Tab", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
            if (allowed.includes(e.key)) return;
            e.preventDefault();
          }}
          onChange={readOnly ? undefined : (e) => onChange?.(e.target.value)}
        />
      </div>
    </div>
  );
};

const CalculationSheetBox = ({
  img,
  variant,
  option,
  text,
  operator,
  input,
  value,
  onChange,
  readOnly,
  text2,
  operator2,
  input2,
  value2,
  onChange2,
  readOnly2,
  text3,
  operator3,
  input3,
  value3,
  onChange3,
  readOnly3,
  text4,
  operator4,
  input4,
  value4,
  onChange4,
  readOnly4,
  readOnlyAll = false,
}: Props) => {
  const ro1 = readOnlyAll || !!readOnly;
  const ro2 = readOnlyAll || !!readOnly2;
  const ro3 = readOnlyAll || !!readOnly3;
  const ro4 = readOnlyAll || !!readOnly4;

  return (
    <div className={`csBoxContainer ${variant}`}>
      {/* LEFT */}
      <div className="csBox-option">
        {img && <img src={img} alt="" />}
        <div className="csOptionText">{option}</div>
      </div>

      {/* RIGHT */}
      <div className="csBox-text">
        <Line
          label={text}
          operator={operator}
          placeholder={input}
          value={value}
          onChange={onChange}
          readOnly={ro1}
        />

        {text2 !== undefined && value2 !== undefined && (
          <Line
            label={text2}
            operator={operator2}
            placeholder={input2}
            value={value2}
            onChange={onChange2}
            readOnly={ro2}
          />
        )}

        {text3 !== undefined && value3 !== undefined && (
          <Line
            label={text3}
            operator={operator3}
            placeholder={input3}
            value={value3}
            onChange={onChange3}
            readOnly={ro3}
          />
        )}

        {text4 !== undefined && value4 !== undefined && (
          <Line
            label={text4}
            operator={operator4}
            placeholder={input4}
            value={value4}
            onChange={onChange4}
            readOnly={ro4}
          />
        )}
      </div>
    </div>
  );
};

export default CalculationSheetBox;
