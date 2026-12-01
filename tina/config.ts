import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

const imageFields = [
  { type: "image" as const, name: "src", label: "Görsel (WebP)", required: true },
  { type: "string" as const, name: "title", label: "Başlık" },
  { type: "string" as const, name: "city", label: "Şehir / Yer" },
  { type: "string" as const, name: "setLabel", label: "Set / Bölüm (örn: Set 1 - Sabah)" },
  { type: "string" as const, name: "note", label: "Kısa Not / Alt Metin" },
];

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "portfolio",
        label: "Sergiler & Hikayeler",
        path: "src/content/portfolio",
        format: "mdx",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Başlık",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "category",
            label: "Kategori (örn: İnsan & Tezatlık, Şehir & Doğa, Sualtı, Kafe)",
          },
          {
            type: "datetime",
            name: "date",
            label: "Tarih",
          },
          {
            type: "object",
            list: true,
            name: "blocks",
            label: "Sayfa Akışı (Bloklar)",
            ui: {
              visualSelector: true,
            },
            templates: [
              {
                name: "heroImage",
                label: "Tam Ekran Görsel (Hero)",
                fields: [
                  { type: "image", name: "src", label: "Görsel" },
                  { type: "string", name: "title", label: "Görsel Üzerindeki Büyük Yazı" },
                  { type: "string", name: "subtitle", label: "Alt Yazı" },
                ],
              },
              {
                name: "heroVideo",
                label: "Söyleşi / Video (Vimeo veya YouTube)",
                fields: [
                  { type: "string", name: "videoUrl", label: "Video URL (Vimeo veya YouTube)" },
                  { type: "string", name: "guest", label: "Konuk" },
                  { type: "string", name: "title", label: "Başlık / Kırılma Cümlesi" },
                ],
              },
              {
                name: "verticalGallery",
                label: "Dikey Kaydırma Galerisi (Scroll Down)",
                fields: [
                  {
                    type: "object",
                    list: true,
                    name: "images",
                    label: "Görseller",
                    ui: {
                      itemProps: (item) => ({
                        label: item?.title || item?.city || item?.note || "Görsel",
                      }),
                    },
                    fields: imageFields,
                  },
                ],
              },
              {
                name: "horizontalGallery",
                label: "Yatay Kaydırma Galerisi (Scroll to Sides)",
                fields: [
                  {
                    type: "object",
                    list: true,
                    name: "images",
                    label: "Görseller",
                    ui: {
                      itemProps: (item) => ({
                        label: item?.title || item?.city || item?.note || "Görsel",
                      }),
                    },
                    fields: imageFields,
                  },
                ],
              },
              {
                name: "textBlock",
                label: "Metin Bloğu",
                fields: [
                  { type: "rich-text", name: "content", label: "Metin İçeriği", isBody: true },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
});