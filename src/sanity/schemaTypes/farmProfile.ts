import { defineField, defineType } from "sanity";

export const farmProfile = defineType({
  name: "farmProfile",
  title: "Profil Peternakan",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nama Peternakan",
      type: "string",
      initialValue: "Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg)",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline Singkat",
      type: "string",
      initialValue:
        "Pembenihan & Pembesaran Lele Sangkuriang Bersertifikat CPIB KKP di Bandung",
    }),
    defineField({
      name: "description",
      title: "Deskripsi Usaha",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "whatsappNumber",
      title: "Nomor WhatsApp",
      type: "string",
      description: "Contoh: 0895343638285",
      initialValue: "0895343638285",
    }),
    defineField({
      name: "mapsUrl",
      title: "Link Google Maps",
      type: "url",
      initialValue: "https://maps.app.goo.gl/Mg1SBEQ6NwM2vBjt7",
    }),
    defineField({
      name: "address",
      title: "Alamat / Area Lokasi",
      type: "string",
      initialValue:
        "Area Bojongsoang & Kab. Bandung (melayani Bandung, Baleendah, Cibiru, Sumedang, Bandung Barat)",
    }),
    defineField({
      name: "operatingHours",
      title: "Jam Operasional Kunjungan",
      type: "string",
      initialValue: "Setiap hari, 08.00 – 17.00 WIB (Konfirmasi via WA sebelum datang)",
    }),
    defineField({
      name: "cpibNote",
      title: "Info Sertifikasi CPIB / KKP",
      type: "string",
      initialValue: "Tersertifikasi CPIB (Cara Pembesaran Ikan yang Baik) KKP – Diperbarui tiap 2 tahun",
    }),
    defineField({
      name: "cpibImage",
      title: "Foto Sertifikat CPIB",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "gallery",
      title: "Galeri Foto Kolam & Ikan",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "caption",
              title: "Keterangan Foto",
              type: "string",
            },
          ],
        },
      ],
    }),
  ],
});
