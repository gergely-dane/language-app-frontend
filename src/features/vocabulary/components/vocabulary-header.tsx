import { useI18n } from "@/hooks/use-i18n";

export const VocabularyHeader = () => {
  const t = useI18n();

  return (
    <div>
      <h1 className="text-3xl">{t("vocabulary.title")}</h1>

      <p className="text-muted-foreground font-semibold">
        {t("vocabulary.anOverviewOfAllYourWords")}
      </p>
    </div>
  );
};
