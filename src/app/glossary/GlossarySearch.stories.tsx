import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GlossarySearch } from "./GlossarySearch";
import { moveTable } from "./moves/moveData";
import { TERM_CATEGORIES, termTable } from "./terms/termData";

const meta = {
  component: GlossarySearch,
} satisfies Meta<typeof GlossarySearch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Moves: Story = {
  args: {
    entries: moveTable,
    searchLabel: "ムーブを検索",
    placeholder: "例: ヒールフック、でっどぽいんと",
    emptyMessage: "該当するムーブが見つかりませんでした。",
  },
};

export const TermsByCategory: Story = {
  args: {
    entries: termTable,
    categories: TERM_CATEGORIES,
    searchLabel: "用語を検索",
    placeholder: "例: ガバ、すらぶ",
    emptyMessage: "該当する用語が見つかりませんでした。",
  },
};
