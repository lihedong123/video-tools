import type { Category } from "../types/catalog";

type GuideCard = {
  title: string;
  copy: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

export function useLocalizedContent() {
  const { t, tm, rt } = useI18n();
  type ResolvedMessage = Parameters<typeof rt>[0];

  function messageArray<T>(key: string) {
    // @nuxtjs/i18n 的 tm() 类型需要同时覆盖字符串、对象和数组。
    // 这里读取的 key 都在 locale 文件里明确写成数组，所以集中转换，避免每个页面重复处理类型。
    return tm(key) as unknown as T[];
  }

  function textArray(key: string) {
    // Vue I18n 的 tm() 读取数组时，数组项可能是内部消息对象。
    // 页面上直接渲染这些对象会显示成 JSON，所以这里统一用 rt() 转成最终文案。
    return messageArray<ResolvedMessage>(key).map((item) => rt(item));
  }

  function guideCards() {
    return messageArray<Record<keyof GuideCard, ResolvedMessage>>("guide.cards").map((card) => {
      return {
        title: rt(card.title),
        copy: rt(card.copy)
      };
    }) as GuideCard[];
  }

  function faqItems() {
    return messageArray<Record<keyof FaqItem, ResolvedMessage>>("faq.items").map((faq) => {
      return {
        question: rt(faq.question),
        answer: rt(faq.answer)
      };
    }) as FaqItem[];
  }

  function categoryName(category: Category) {
    return t(`catalog.categories.${category.slug}.name`);
  }

  function localizedCategory(category: Category) {
    return {
      ...category,
      name: t(`catalog.categories.${category.slug}.name`),
      summary: t(`catalog.categories.${category.slug}.summary`),
      tags: textArray(`catalog.categories.${category.slug}.tags`)
    };
  }

  return {
    categoryName,
    faqItems,
    guideCards,
    localizedCategory,
    textArray
  };
}
