import { APP_NAME } from "@/constants";
import type {
  ExportFormat,
  TranslationStatus,
} from "@/features/vocabulary/types";

export const ALLOWED_IMPORT_EXTENSIONS = [".xlsx", ".xls", ".csv"];

export const MAX_IMPORT_FILE_SIZE_BYTES = 1024 * 1024;

export const MAX_TAGS = 5;

export const MAX_TAG_LENGTH = 100;

export const TAG_DRAG_THRESHOLD_PX = 5;

export const TAG_REORDER_COOLDOWN_MS = 120;

export const MAX_AUDIO_CACHE_ENTRIES = 50;

export const MAX_TRANSLATION_CACHE_ENTRIES = 100;

export const PAGINATION_SIBLINGS_MOBILE = 1;

export const PAGINATION_SIBLINGS_DESKTOP = 2;

export const LAST_ADDED_SOURCE_LANGUAGE_KEY = "lastAddedSourceLanguageId";

export const LAST_ADDED_TARGET_LANGUAGE_KEY = "lastAddedTargetLanguageId";

export const EXPORT_FORMAT = {
  Xlsx: 0,
  Csv: 1,
} as const;

export const EXPORT_FORMAT_EXTENSIONS: Record<ExportFormat, string> = {
  [EXPORT_FORMAT.Xlsx]: "xlsx",
  [EXPORT_FORMAT.Csv]: "csv",
};

export const EXPORT_FORMAT_OPTIONS = [
  {
    value: EXPORT_FORMAT.Xlsx,
    label: "formatXlsx",
    tooltip: "formatXlsxTooltip",
  },
  {
    value: EXPORT_FORMAT.Csv,
    label: "formatCsv",
    tooltip: "formatCsvTooltip",
  },
] as const;

export const FLASHCARD_DIRECTION = {
  Both: 0,
  Normal: 1,
  Reverse: 2,
} as const;

export const RETIRE_DIRECTION_OPTIONS = [
  { value: FLASHCARD_DIRECTION.Normal, label: "normal" },
  { value: FLASHCARD_DIRECTION.Reverse, label: "reverse" },
  { value: FLASHCARD_DIRECTION.Both, label: "both" },
] as const;

export const EXPORT_SCOPE = {
  Selected: "selected",
  Filtered: "filtered",
  All: "all",
} as const;

export const EXPORT_SCOPE_OPTIONS = [
  {
    value: EXPORT_SCOPE.Selected,
    label: "scopeSelected",
    tooltip: "scopeSelectedTooltip",
  },
  {
    value: EXPORT_SCOPE.Filtered,
    label: "scopeFiltered",
    tooltip: "scopeFilteredTooltip",
  },
  {
    value: EXPORT_SCOPE.All,
    label: "scopeAll",
    tooltip: "scopeAllTooltip",
  },
] as const;

export const TRANSLATION_STATUS = {
  Due: 0,
  New: 1,
  Retired: 2,
} as const;

export const TRANSLATION_STATUS_OPTIONS = [
  { value: TRANSLATION_STATUS.Due, label: "due" },
  { value: TRANSLATION_STATUS.New, label: "new" },
  { value: TRANSLATION_STATUS.Retired, label: "retired" },
] as const satisfies readonly {
  value: TranslationStatus;
  label: string;
}[];

export const ALL_STATUSES_VALUE = "all";

export const SORTABLE_COLUMNS = ["word", "createdAt", "nextReview"] as const;

export const DEFAULT_SORT_COLUMN = "createdAt";

export const URL_PARAM = {
  Page: "page",
  Search: "q",
  SourceLanguage: "from",
  TargetLanguage: "to",
  Status: "status",
  Sort: "sort",
  Order: "order",
} as const;

export const SKELETON_ROW_COUNT = 10;

export const COLUMN_CLASS_NAMES = {
  select: "w-10 align-middle!",
  word: "lg:w-1/3",
  translations: "lg:w-1/3",
  nextReview: "w-28 lg:w-1/4",
  createdAt: "w-1/5",
  definition: "w-11 overflow-visible pr-0",
  retire: "w-11 overflow-visible pr-0",
  edit: "w-14",
} as const;

export const MOBILE_HIDDEN_COLUMNS = [
  "select",
  "createdAt",
  "definition",
  "retire",
  "edit",
];

export const TOOLBAR_LINK_CLASS_NAME = "h-auto shrink-0 px-0 py-0";

export const ROW_CLICK_IGNORED_SELECTOR =
  "button, a, input, label, [role='checkbox'], [tabindex]";

export const ROW_ACTION_VISIBILITY =
  "opacity-0 transition-opacity group-hover:opacity-100 group-has-[:focus-visible]:opacity-100";

export const MAX_VISIBLE_CELL_WORDS = 2;

export const IMPORT_TEMPLATE_FILE_NAME = `${APP_NAME.toLowerCase()}-import-template.csv`;

export const IMPORT_TEMPLATE_HEADER = [
  "Source language",
  "Target language",
  "Words",
  "Translations",
  "Definition",
  "Knowledge level",
];

export const IMPORT_TEMPLATE_ROWS = [
  ["German", "English", "Hund", "dog, hound", "A domesticated animal", "0"],
  ["Spanish", "English", "buenos días", "good morning", "", "2"],
];

export const KNOWLEDGE_LEVEL_LABELS = [
  "newToMe",
  "seenIt",
  "knowIt",
  "knowItWell",
] as const;

export const DELETE_CONFIRM_THRESHOLD = 10;

export const LONG_PRESS_MS = 500;

export const LONG_PRESS_MOVE_TOLERANCE_PX = 10;

export const LONG_PRESS_VIBRATION_MS = 15;
