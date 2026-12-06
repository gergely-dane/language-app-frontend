import { Suspense } from "react";

import { VocabularyPage } from "@/app/vocabulary/_components/vocabulary-page";
import { VocabularyPageSkeleton } from "@/features/vocabulary/components/vocabulary-page-skeleton";

export default function Page() {
  return (
    <Suspense fallback={<VocabularyPageSkeleton />}>
      <VocabularyPage />
    </Suspense>
  );
}
