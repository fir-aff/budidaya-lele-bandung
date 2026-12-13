import { defineField, defineType } from "sanity";

export const stockItem = defineType({
  name: "stockItem",
  title: "Stok Ikan & Benih",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nama Produk / Jenis",
      type: "string",
      description: "Contoh: Benih Lele Sangkuriang 4 cm",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Pembenihan Lele", value: "benih_lele" },
          { title: "Pembesaran / Konsumsi Lele", value: "konsumsi_lele" },
          { title: "Pembenihan Nila", value: "benih_nila" },
          { title: "Olahan Lele (Situasional)", value: "olahan" },
        ],
      },
      initialValue: "benih_lele",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sizeLabel",
      title: "Ukuran / Spesifikasi",
      type: "string",
      description: "Contoh: 3 cm, 4 cm, 5 cm, atau 7–9 ekor/kg",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "quantity",
      title: "Perkiraan Jumlah Stok",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: "unit",
      title: "Satuan",
      type: "string",
      options: {
        list: [
          { title: "Ekor", value: "ekor" },
          { title: "Kg", value: "kg" },
          { title: "Pack / Bungkus", value: "pack" },
        ],
      },
      initialValue: "ekor",
    }),
    defineField({
      name: "price",
      title: "Harga (Rp, opsional)",
      type: "number",
      description: "Kosongkan atau isi 0 jika harga konfirmasi via WA",
    }),
    defineField({
      name: "status",
      title: "Status Ketersediaan",
      type: "string",
      options: {
        list: [
          { title: "Tersedia", value: "tersedia" },
          { title: "Stok Terbatas", value: "terbatas" },
          { title: "Habis", value: "habis" },
        ],
      },
      initialValue: "tersedia",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "notes",
      title: "Catatan Singkat",
      type: "string",
      description: "Contoh: Hasil sortir rutin 2 mingguan, ukuran seragam",
    }),
    defineField({
      name: "sortOrder",
      title: "Urutan Tampil",
      type: "number",
      initialValue: 1,
    }),
  ],
  orderings: [
    {
      title: "Urutan Tampil",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
});
