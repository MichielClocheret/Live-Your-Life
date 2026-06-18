import React from "react";
import "../../css/components-css/GAMEFASES/DataTable.css";

export type TableColumn<K extends string = string> = { key: K; header: string };

// Row moet minstens de kolom-keys als ReactNode hebben, maar mag extra keys hebben met andere types
type RowForColumns<K extends string> = Record<K, React.ReactNode> & Record<string, unknown>;

type Props<K extends string, R extends RowForColumns<K>> = {
  columns: ReadonlyArray<TableColumn<K>>;
  rows: ReadonlyArray<R>;
  onRowClick?: (row: R, index: number) => void;
};

const DataTable = <K extends string, R extends RowForColumns<K>>({
  columns,
  rows,
  onRowClick,
}: Props<K, R>) => {
  return (
    <div className="dtWrap">
      <table className="dt">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{c.header}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              onClick={onRowClick ? () => onRowClick(r, i) : undefined}
              className={onRowClick ? "dtRowClickable" : undefined}
            >
              {columns.map((c) => (
                <td key={c.key}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
