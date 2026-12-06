import { IconLanguage } from "@tabler/icons-react";
import { type KeyboardEvent, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { InputGroupButton } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip } from "@/components/ui/tooltip";
import { useAlert } from "@/context/alert-context";
import { useLanguages } from "@/features/languages/api/get-languages";
import { LanguageSelector } from "@/features/languages/components/language-selector";
import { type Language } from "@/features/languages/types";
import { useCreateTranslation } from "@/features/vocabulary/api/create-translation";
import { useDeleteTranslation } from "@/features/vocabulary/api/delete-translation";
import { useResetTranslationProgress } from "@/features/vocabulary/api/reset-translation-progress";
import { useTranslateWord } from "@/features/vocabulary/api/translate-word";
import { useUpdateTranslation } from "@/features/vocabulary/api/update-translation";
import { AddEditFormFooter } from "@/features/vocabulary/components/add-edit/add-edit-form-footer";
import { InlineTagInput } from "@/features/vocabulary/components/add-edit/inline-tag-input";
import { KnowledgeLevelSlider } from "@/features/vocabulary/components/add-edit/knowledge-level-slider";
import { MoreOptionsToggle } from "@/features/vocabulary/components/add-edit/more-options-toggle";
import { ResetProgressDialog } from "@/features/vocabulary/components/add-edit/reset-progress-dialog";
import { RetireCheckboxes } from "@/features/vocabulary/components/add-edit/retire-checkboxes";
import { TagCapacityNote } from "@/features/vocabulary/components/add-edit/tag-capacity-note";
import { ImportDropzone } from "@/features/vocabulary/components/import/import-dropzone";
import { ImportLayoutHelp } from "@/features/vocabulary/components/import/import-layout-help";
import {
  LAST_ADDED_SOURCE_LANGUAGE_KEY,
  LAST_ADDED_TARGET_LANGUAGE_KEY,
  MAX_TRANSLATION_CACHE_ENTRIES,
} from "@/features/vocabulary/constants";
import { useImportFile } from "@/features/vocabulary/hooks/use-import-file";
import {
  type Translation,
  type TranslationListItem,
  type UpdateTranslationRequest,
} from "@/features/vocabulary/types";
import {
  getStoredLanguageId,
  parseTagInput,
  setWithEvictOldest,
  storeLastAddedLanguageId,
} from "@/features/vocabulary/utils";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";

const translationCache = new Map<string, string[]>();

type AddEditFormContentProps = {
  editMode?: boolean;
  onClose: () => void;
  currentTranslation?: Translation | TranslationListItem;
  initialWord?: string;
  flashcardQueryKey?: readonly unknown[];
  onSaved?: (translation: Translation) => void;
  onDeleted?: () => void;
  onDeleteRequest?: (translation: Translation) => void;
  onProgressReset?: () => void;
};

export const AddEditFormContent = ({
  editMode = false,
  onClose,
  currentTranslation,
  initialWord = "",
  flashcardQueryKey,
  onSaved,
  onDeleted,
  onDeleteRequest,
  onProgressReset,
}: AddEditFormContentProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const { data: languages, getLanguageName } = useLanguages();
  const retireOptionsId = useId();

  const createTranslation = useCreateTranslation();
  const updateTranslation = useUpdateTranslation(currentTranslation?.id, {
    flashcardQueryKey,
  });
  const deleteTranslation = useDeleteTranslation(currentTranslation?.id);
  const resetProgress = useResetTranslationProgress(currentTranslation?.id);
  const translateWord = useTranslateWord();
  const {
    file,
    setFile,
    importFile,
    isPending: isImportPending,
  } = useImportFile(onClose);
  const isMobile = useIsMobileScreen();

  const [sourceLanguageId, setSourceLanguageId] = useState<number | null>(
    () =>
      currentTranslation?.sourceLanguageId ??
      getStoredLanguageId(LAST_ADDED_SOURCE_LANGUAGE_KEY),
  );
  const [targetLanguageId, setTargetLanguageId] = useState<number | null>(
    () =>
      currentTranslation?.targetLanguageId ??
      getStoredLanguageId(LAST_ADDED_TARGET_LANGUAGE_KEY),
  );
  const [word, setWord] = useState<string>(
    currentTranslation
      ? currentTranslation.words.length === 1
        ? currentTranslation.words[0].word
        : ""
      : initialWord,
  );
  const [wordList, setWordList] = useState<string[]>(
    currentTranslation?.words && currentTranslation.words.length > 1
      ? currentTranslation?.words?.map((w) => w.word)
      : [],
  );
  const [translation, setTranslation] = useState<string>(
    currentTranslation?.translations.length === 1
      ? currentTranslation?.translations?.[0]?.word
      : "",
  );
  const [translationList, setTranslationList] = useState<string[]>(
    currentTranslation?.translations &&
      currentTranslation.translations.length > 1
      ? currentTranslation?.translations?.map((t) => t.word)
      : [],
  );
  const [definition, setDefinition] = useState<string>(
    currentTranslation?.definition || "",
  );
  const [knowledgeLevel, setKnowledgeLevel] = useState(0);
  const [isRetired, setIsRetired] = useState(
    currentTranslation?.isRetired ?? false,
  );
  const [isReverseRetired, setIsReverseRetired] = useState(
    currentTranslation?.isReverseRetired ?? false,
  );
  const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [tab, setTab] = useState("addWord");

  const showImportTab = !editMode && isMobile;
  const intervalRetirement =
    currentTranslation && "isIntervalRetired" in currentTranslation
      ? {
          normal: currentTranslation.isIntervalRetired,
          reverse: currentTranslation.isReverseIntervalRetired,
        }
      : { normal: false, reverse: false };

  const effectiveSourceLanguageId =
    sourceLanguageId ?? languages?.[0]?.id ?? null;
  const effectiveTargetLanguageId =
    targetLanguageId ?? languages?.[1]?.id ?? languages?.[0]?.id ?? null;

  const sourceLanguage =
    languages?.find((lang) => lang.id === effectiveSourceLanguageId) || null;
  const targetLanguage =
    languages?.find((lang) => lang.id === effectiveTargetLanguageId) || null;

  const resetForm = () => {
    setWord("");
    setWordList([]);
    setTranslation("");
    setTranslationList([]);
    setDefinition("");
    setKnowledgeLevel(0);
    setIsRetired(false);
    setIsReverseRetired(false);
  };

  const handleLanguageChange = (
    value: Language | null,
    translation: boolean,
  ) => {
    const selectedId = value?.id ?? null;

    if (translation) {
      if (selectedId === effectiveSourceLanguageId) {
        setSourceLanguageId(effectiveTargetLanguageId);
      }
      setTargetLanguageId(selectedId);
    } else {
      if (selectedId === effectiveTargetLanguageId) {
        setTargetLanguageId(effectiveSourceLanguageId);
      }
      setSourceLanguageId(selectedId);
    }
  };

  const formOnKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Enter") return;
    // Portaled menus and dialogs bubble through the React tree but sit outside this element.
    if (!e.currentTarget.contains(e.target as Node)) return;
    if ((e.target as HTMLElement).closest("button")) return;

    void handleSave();
  };

  const handleEmptyEnter = () => {
    void handleSave();
  };

  const showSavedAlert = () =>
    showAlert({ title: t("vocabulary.wordSaved"), variant: "default" });

  const saveEdit = async (payload: UpdateTranslationRequest) => {
    try {
      const updatedTranslation = await updateTranslation.mutateAsync(payload);
      onSaved?.(updatedTranslation);
    } catch (error: any) {
      showAlert({
        title:
          (error.response?.data?.message as string) ||
          t("vocabulary.errorSavingWord"),
        variant: "destructive",
        action: {
          label: t("general.retry"),
          onClick: () => void saveEdit(payload),
        },
      });
    }
  };

  const handleSave = async () => {
    if (
      (!word && !wordList.length) ||
      (!translation && !translationList.length) ||
      !effectiveSourceLanguageId ||
      !effectiveTargetLanguageId
    ) {
      return;
    }

    const finalWords = parseTagInput(word, wordList);
    const finalTranslations = parseTagInput(translation, translationList);

    const payload: UpdateTranslationRequest = {
      words: finalWords,
      translations: finalTranslations,
      sourceLanguageId: effectiveSourceLanguageId,
      targetLanguageId: effectiveTargetLanguageId,
      definition,
      isRetired,
      isReverseRetired,
    };

    if (editMode) {
      onClose();
      showSavedAlert();
      void saveEdit(payload);
      return;
    }

    try {
      await createTranslation.mutateAsync({
        ...payload,
        knowledgeLevel,
      });

      resetForm();

      storeLastAddedLanguageId(
        LAST_ADDED_SOURCE_LANGUAGE_KEY,
        effectiveSourceLanguageId,
      );
      storeLastAddedLanguageId(
        LAST_ADDED_TARGET_LANGUAGE_KEY,
        effectiveTargetLanguageId,
      );

      onClose();
      showSavedAlert();
    } catch (error: any) {
      showAlert({
        title:
          (error.response?.data?.message as string) ||
          t("vocabulary.errorSavingWord"),
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    if (!currentTranslation) return;

    if (onDeleteRequest) {
      onDeleteRequest(currentTranslation);
      onClose();
      return;
    }

    try {
      await deleteTranslation.mutateAsync();
      onDeleted?.();
      onClose();
      showAlert({
        title: t("vocabulary.deleteWords.deleted", { count: 1 }),
        variant: "default",
      });
    } catch (error: any) {
      showAlert({
        title:
          (error.response?.data?.message as string) ||
          t("vocabulary.deleteWords.error"),
        variant: "destructive",
      });
    }
  };

  const handleResetProgress = async () => {
    try {
      await resetProgress.mutateAsync();
      setIsResetDialogOpen(false);
      onProgressReset?.();
      showAlert({
        title: t("vocabulary.resetProgress.success"),
        variant: "default",
      });
    } catch (error: any) {
      showAlert({
        title:
          (error.response?.data?.message as string) ||
          t("vocabulary.resetProgress.error"),
        variant: "destructive",
      });
    }
  };

  const handleTranslate = async () => {
    const firstWordToTranslate =
      [...wordList, ...(word ? [word.trim()] : [])][0] || "";

    if (
      !firstWordToTranslate ||
      !effectiveSourceLanguageId ||
      !effectiveTargetLanguageId
    ) {
      return;
    }

    const cacheKey = `${firstWordToTranslate}_${effectiveSourceLanguageId}_${effectiveTargetLanguageId}`;

    try {
      let translations: string[];
      if (translationCache.has(cacheKey)) {
        translations = translationCache.get(cacheKey)!;
      } else {
        const result = await translateWord.mutateAsync({
          word: firstWordToTranslate,
          sourceLanguageId: effectiveSourceLanguageId,
          targetLanguageId: effectiveTargetLanguageId,
        });
        translations = result.translations;
        setWithEvictOldest(
          translationCache,
          cacheKey,
          translations,
          MAX_TRANSLATION_CACHE_ENTRIES,
        );
      }

      const overlapping = translations.filter((t) =>
        translationList.includes(t),
      );

      if (overlapping.length > 0) {
        setTranslationList((prev) =>
          prev.filter((t) => !overlapping.includes(t)),
        );
      }

      const newTranslationsStr = translations.join(", ");

      if (newTranslationsStr) {
        setTranslation(newTranslationsStr);
      }
    } catch {
      showAlert({
        title: t("vocabulary.errorTranslatingWord", {
          word: firstWordToTranslate,
          targetLanguage:
            (targetLanguage && getLanguageName(targetLanguage)) || "...",
        }),
        variant: "destructive",
      });
    }
  };

  const translateValues = {
    word: [...wordList, ...(word ? [word] : [])][0] || "...",
    targetLanguage:
      (targetLanguage && getLanguageName(targetLanguage)) || "...",
  };

  return (
    <Tabs value={showImportTab ? tab : "addWord"} onValueChange={setTab}>
      {showImportTab && (
        <TabsList className="mb-1 w-full">
          <TabsTrigger value="addWord">{t("vocabulary.addWord")}</TabsTrigger>

          <TabsTrigger value="import">
            {t("vocabulary.import.button")}
          </TabsTrigger>
        </TabsList>
      )}

      <div className="grid min-w-0">
        <TabsContent
          className="col-start-1 row-start-1 flex min-w-0 flex-col data-[state=inactive]:invisible"
          value="addWord"
          forceMount
          onKeyDown={formOnKeyDown}
        >
          <div className="grid min-w-0 gap-4">
            <div className="grid min-w-0 gap-1.5">
              <Label htmlFor="word-input">{t("general.word")}</Label>

              <div className="flex min-w-0 items-center gap-2">
                <InlineTagInput
                  id="word-input"
                  enterKeyHint="done"
                  autoCapitalize="none"
                  placeholder={t("vocabulary.enterTheWord")}
                  tags={wordList}
                  onTagsChange={setWordList}
                  inputValue={word}
                  onInputValueChange={setWord}
                  onEmptyEnter={handleEmptyEnter}
                  addonEnd={
                    <Tooltip
                      content={t.rich("vocabulary.translateWordInto", {
                        ...translateValues,
                        bold: (chunks) => (
                          <span className="font-semibold">{chunks}</span>
                        ),
                      })}
                    >
                      <InputGroupButton
                        className="border-input size-9 shrink-0 rounded-md border p-0 shadow-xs"
                        variant="outline"
                        aria-label={t.markup("vocabulary.translateWordInto", {
                          ...translateValues,
                          bold: (chunks) => chunks,
                        })}
                        onClick={() => void handleTranslate()}
                        isLoading={translateWord.isPending}
                        disabled={
                          (!word.trim() && !wordList.length) ||
                          !effectiveSourceLanguageId ||
                          !effectiveTargetLanguageId
                        }
                      >
                        <IconLanguage className="text-primary size-4" />
                      </InputGroupButton>
                    </Tooltip>
                  }
                />

                <LanguageSelector
                  className="w-14 shrink-0 lg:w-32"
                  role="source"
                  value={sourceLanguage}
                  onChange={(value) => handleLanguageChange(value, false)}
                />
              </div>

              <TagCapacityNote count={wordList.length} />
            </div>

            <div className="grid min-w-0 gap-1.5">
              <Label htmlFor="translation-input">
                {t("general.translations")}
              </Label>

              <div className="flex min-w-0 items-center gap-2">
                <InlineTagInput
                  id="translation-input"
                  placeholder={t("vocabulary.enterTheTranslation")}
                  enterKeyHint="done"
                  autoCapitalize="none"
                  tags={translationList}
                  onTagsChange={setTranslationList}
                  inputValue={translation}
                  onInputValueChange={setTranslation}
                  onEmptyEnter={handleEmptyEnter}
                />

                <LanguageSelector
                  className="w-14 shrink-0 lg:w-32"
                  role="target"
                  value={targetLanguage}
                  onChange={(value) => handleLanguageChange(value, true)}
                />
              </div>

              <TagCapacityNote count={translationList.length} />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="definition-input">
                {t("vocabulary.definitionOptional")}
              </Label>

              <Textarea
                id="definition-input"
                placeholder={t("vocabulary.enterDefinition")}
                value={definition}
                onChange={(e) => setDefinition(e.target.value)}
                maxLength={500}
              />
            </div>
          </div>

          {!editMode && (
            <KnowledgeLevelSlider
              value={knowledgeLevel}
              onChange={setKnowledgeLevel}
            />
          )}

          {!editMode && (
            <div className="mt-4">
              <MoreOptionsToggle
                controlsId={retireOptionsId}
                isOpen={isMoreOptionsOpen}
                onToggle={() => setIsMoreOptionsOpen((open) => !open)}
              />
            </div>
          )}

          {(editMode || isMoreOptionsOpen) && (
            <div id={retireOptionsId} className="mt-4">
              <RetireCheckboxes
                sourceLanguage={
                  (sourceLanguage && getLanguageName(sourceLanguage)) || ""
                }
                targetLanguage={
                  (targetLanguage && getLanguageName(targetLanguage)) || ""
                }
                isRetired={isRetired}
                isReverseRetired={isReverseRetired}
                isIntervalRetired={intervalRetirement.normal}
                isReverseIntervalRetired={intervalRetirement.reverse}
                onRetiredChange={setIsRetired}
                onReverseRetiredChange={setIsReverseRetired}
              />
            </div>
          )}

          <AddEditFormFooter
            editMode={editMode}
            isSaving={
              createTranslation.isPending || updateTranslation.isPending
            }
            isSaveDisabled={
              (!word && !wordList.length) ||
              (!translationList.length && !translation)
            }
            onCancel={onClose}
            onSave={() => void handleSave()}
            onResetProgress={() => setIsResetDialogOpen(true)}
            onDelete={() => void handleDelete()}
          />
        </TabsContent>

        {showImportTab && (
          <TabsContent
            className="col-start-1 row-start-1 flex flex-col data-[state=inactive]:invisible"
            value="import"
            forceMount
          >
            <ImportLayoutHelp />

            <ImportDropzone
              className="mt-2 min-h-40 flex-1"
              file={file}
              onChange={setFile}
            />

            <Button
              className="mx-auto mt-4 w-30"
              onClick={() => void importFile()}
              isLoading={isImportPending}
              disabled={!file}
            >
              {t("vocabulary.import.button")}
            </Button>
          </TabsContent>
        )}
      </div>

      {editMode && (
        <ResetProgressDialog
          open={isResetDialogOpen}
          onOpenChange={setIsResetDialogOpen}
          onConfirm={() => void handleResetProgress()}
          isLoading={resetProgress.isPending}
        />
      )}
    </Tabs>
  );
};
