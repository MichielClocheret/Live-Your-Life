import React from "react";
import "../../css/components-css/GAMEFASES/DataTable.css";
import "../../css/components-css/GAMEFASES/OptionPickerTable.css";

export type Choice<K extends string> = { key: K; header: string };
export type PickerRow<K extends string> = { label: string; values: Record<K, React.ReactNode> };

type Props<K extends string> = {
  titleLeft: string;
  choices: ReadonlyArray<Choice<K>>;
  rows?: ReadonlyArray<PickerRow<K>>;
  selectedKey: K | null;
  onSelect: (key: K) => void;
  disabledKeys?: ReadonlyArray<K>;
  disabled?: boolean;
};

const OptionPickerTable = <K extends string,>({
  titleLeft,
  choices,
  rows,
  selectedKey,
  onSelect,
  disabledKeys,
  disabled = false,
}: Props<K>) => {
  return (
    <div className="dtWrap optDtWrap">
      <table className="dt optDt">
        <thead>
          <tr>
            <th className="optSelectLeft">{titleLeft}</th>
            {choices.map((c) => {
              const isDisabled = disabled || (disabledKeys?.includes(c.key) ?? false);
              return (
              <th key={c.key} className="optSelectCell">
                <button
                  type="button"
                  className={`optSelectBtn ${selectedKey === c.key ? "isActive" : ""} ${isDisabled ? "isDisabled" : ""}`}
                  onClick={() => !isDisabled && onSelect(c.key)}
                  disabled={isDisabled}
                >
                  {c.header}
                </button>
              </th>
            );})}
          </tr>
        </thead>

        {rows && rows.length > 0 && (
          <tbody>
            {rows.map((r) => (
              <tr key={String(r.label)}>
                <td>{r.label}</td>
                {choices.map((c) => (
                  <td key={c.key}>{r.values[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
};

export default OptionPickerTable;
