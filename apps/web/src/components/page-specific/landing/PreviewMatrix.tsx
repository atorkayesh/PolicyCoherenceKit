import {
  PREVIEW_MATRIX,
  PREVIEW_POLICIES,
  PREVIEW_TEXT,
} from "@/constants/landing.constants";
import { RATING_TOKENS, tokenFor } from "@/constants/theme.constants";
import { cn } from "@/lib/utils";

const CELL = "flex h-10 items-center justify-center rounded-md text-sm";

/** The sample 4×4 interaction matrix in the toolkit's rating colours (row influences column). */
export function PreviewMatrix() {
  return (
    <div
      role="img"
      aria-label={PREVIEW_TEXT.MATRIX_LABEL}
      className="grid grid-cols-[2.5rem_repeat(4,minmax(0,1fr))] gap-1.5"
    >
      <span />
      {PREVIEW_POLICIES.map((policy) => (
        <span
          key={policy}
          className="pb-1 text-center text-[0.7rem] font-semibold text-muted-foreground"
        >
          {policy}
        </span>
      ))}
      {PREVIEW_MATRIX.map((row, rowIndex) => (
        <PreviewRow
          key={PREVIEW_POLICIES[rowIndex]}
          policy={PREVIEW_POLICIES[rowIndex]}
          row={row}
        />
      ))}
    </div>
  );
}

function PreviewRow({
  policy,
  row,
}: {
  policy: string;
  row: (typeof PREVIEW_MATRIX)[number];
}) {
  return (
    <>
      <span className="flex items-center text-[0.7rem] font-semibold text-muted-foreground">
        {policy}
      </span>
      {row.map((cell, colIndex) =>
        cell ? (
          <span
            key={PREVIEW_POLICIES[colIndex]}
            title={cell.label}
            className={cn(
              CELL,
              "font-bold",
              tokenFor(RATING_TOKENS, cell.label),
            )}
          >
            {cell.score}
          </span>
        ) : (
          <span
            key={PREVIEW_POLICIES[colIndex]}
            className={cn(CELL, "bg-muted text-muted-foreground")}
          >
            {PREVIEW_TEXT.DIAGONAL}
          </span>
        ),
      )}
    </>
  );
}
