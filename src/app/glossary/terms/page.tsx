import { GlossarySearch } from "../GlossarySearch";
import { TERM_CATEGORIES, termTable } from "./termData";

export default function GlossaryTermsPage() {
  return (
    <div className="w-full px-4 py-8">
      <h2 className="text-xl font-bold text-amber-700">クライミング一般用語集</h2>
      <div className="mt-6">
        <GlossarySearch
          entries={termTable}
          categories={TERM_CATEGORIES}
          searchLabel="用語を検索"
          placeholder="例: ガバ、すらぶ"
          emptyMessage="該当する用語が見つかりませんでした。"
        />
      </div>
    </div>
  );
}
