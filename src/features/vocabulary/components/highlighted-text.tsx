import { splitByMatch } from "@/features/vocabulary/utils";

type HighlightedTextProps = {
  text: string;
  query: string;
};

export const HighlightedText = ({ text, query }: HighlightedTextProps) => (
  <>
    {splitByMatch(text, query).map((segment, index) =>
      segment.isMatch ? (
        <mark
          key={index}
          className="bg-primary/20 text-foreground dark:bg-primary/50 rounded-[3px] px-px"
        >
          {segment.text}
        </mark>
      ) : (
        segment.text
      ),
    )}
  </>
);
