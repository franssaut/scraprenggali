// Data Otomatis Hasil Scraping Renggali Group
const RENGGALI_DATA = {
  "source_url": "https://sites.google.com/view/proyekrenggali/home",
  "scraped_at": "2026-12-19 14:46:30",
  "scraped_at_formatted": "19 December 2026, 14:46 WIB",
  "total_projects": 18,
  "latest_updates": [
    {
      "id": "book_1",
      "type": "BOOKING",
      "badge": "Booking Unit Live",
      "badge_color": "emerald",
      "title": "Unit PAR Blok C3/16 Terbooking",
      "description": "Skema: Booking Unit • Sales: SONIA • Status Sisforum: ",
      "date": "Baru Saja",
      "project_name": "PAR",
      "link_type": "scroll_booking",
      "target": "#booking-section"
    },
    {
      "id": "book_2",
      "type": "BOOKING",
      "badge": "Booking Unit Live",
      "badge_color": "emerald",
      "title": "Unit PAR Blok C6/12A Terbooking",
      "description": "Skema: CASH TAHAP • Sales: NELSON • Status Sisforum: SISFORUM OKE",
      "date": "Baru Saja",
      "project_name": "PAR",
      "link_type": "scroll_booking",
      "target": "#booking-section"
    },
    {
      "id": "book_3",
      "type": "BOOKING",
      "badge": "Booking Unit Live",
      "badge_color": "emerald",
      "title": "Unit RSN Blok SSC/12 Terbooking",
      "description": "Skema: CICIL UM  • Sales: DUTA • Status Sisforum: SISFORUM OKE",
      "date": "Baru Saja",
      "project_name": "RSN",
      "link_type": "scroll_booking",
      "target": "#booking-section"
    },
    {
      "id": "promo_Renggali R",
      "type": "PROMO",
      "badge": "Promo Diskon Hot",
      "badge_color": "amber",
      "title": "Promo Terbaru: Renggali Residence",
      "description": "PROMO TERBARU | Diskon | Gratis | : BPHTB, SHGB, AJB Dan 5% Saldo Bank | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin! | 🟥= Free Dapur",
      "date": "Oktober 2026",
      "project_name": "Renggali Residence",
      "link_type": "open_modal",
      "target": "Renggali Residence"
    },
    {
      "id": "promo_Taman Anug",
      "type": "PROMO",
      "badge": "Promo Diskon Hot",
      "badge_color": "amber",
      "title": "Promo Terbaru: Taman Anugerah Residence",
      "description": "PROMO TERBARU | Gratis | : BPHTB, SHGB, AJB Dan 4% Saldo Bank | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "date": "Oktober 2026",
      "project_name": "Taman Anugerah Residence",
      "link_type": "open_modal",
      "target": "Taman Anugerah Residence"
    },
    {
      "id": "promo_Anugerah R",
      "type": "PROMO",
      "badge": "Promo Diskon Hot",
      "badge_color": "amber",
      "title": "Promo Terbaru: Anugerah Renggali",
      "description": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB Dan | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "date": "Oktober 2026",
      "project_name": "Anugerah Renggali",
      "link_type": "open_modal",
      "target": "Anugerah Renggali"
    },
    {
      "id": "doc_1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr",
      "type": "DOKUMEN",
      "badge": "Site Plan Baru",
      "badge_color": "blue",
      "title": "Update Site Plan: Renggali Residence",
      "description": "Berkas resmi 'SP RRT 31 MEI 25.pdf' telah diperbarui dan siap diunduh.",
      "date": "Edisi Terbaru",
      "project_name": "Renggali Residence",
      "link_type": "external_download",
      "target": "https://drive.google.com/uc?id=1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr&export=download"
    },
    {
      "id": "doc_10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O",
      "type": "DOKUMEN",
      "badge": "Site Plan Baru",
      "badge_color": "blue",
      "title": "Update Site Plan: Taman Anugerah Residence",
      "description": "Berkas resmi 'SP TAR 31 OKT 24.pdf' telah diperbarui dan siap diunduh.",
      "date": "Edisi Terbaru",
      "project_name": "Taman Anugerah Residence",
      "link_type": "external_download",
      "target": "https://drive.google.com/uc?id=10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O&export=download"
    },
    {
      "id": "doc_1Gyhuu-jA6d2slxubD837d1R99v6mtLky",
      "type": "DOKUMEN",
      "badge": "Dokumen Baru",
      "badge_color": "blue",
      "title": "Update Dokumen: Cluster Ivory",
      "description": "Berkas resmi 'A.IVORY 2026.pdf' telah diperbarui dan siap diunduh.",
      "date": "Edisi Terbaru",
      "project_name": "Cluster Ivory",
      "link_type": "external_download",
      "target": "https://drive.google.com/uc?id=1Gyhuu-jA6d2slxubD837d1R99v6mtLky&export=download"
    }
  ],
  "projects": [
    {
      "project_name": "Renggali Residence",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/renggaliresidence/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQeuiJu5mQy0aDERg8TK-BnPNQ_7N6W-_jlCt8_i50Eo4AQB7OzNh_YwCIikZQGt22q0Qa9phDtmknCHGiGNe-uQYBL5b4RdDqWMfeQVwVSLWEY5Ke-cXYpVXUtu2fN-HRqiKN6LWs6Oof2wON95RzpAPfwGUb70JLtHDWdu2ipBJLhmJd36nmNulCQx1VxxLbANAja4lkzl_TLfptt2PwOnu8c_yg9yyUbqHaluqoc=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : BPHTB, SHGB, AJB Dan 5% Saldo Bank | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin! | 🟥= Free Dapur",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": BPHTB, SHGB, AJB Dan 5% Saldo Bank",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "🟥= Free Dapur"
      ],
      "documents": [
        {
          "title": "SP RRT 31 MEI 25.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr",
          "preview_url": "https://drive.google.com/file/d/1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr/preview",
          "view_url": "https://drive.google.com/file/d/1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr/view",
          "download_url": "https://drive.google.com/uc?id=1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1TrJFKUxd2iCKqQnZTFiRvXRNdNEb6YEr&sz=w967-h656-p-k-nu"
        },
        {
          "title": "PL RR 16 NOV 26.pdf",
          "doc_type": "Price List",
          "doc_id": "1EcZSYcXBaaIHcHCL85-4eMTcdKJfAPit",
          "preview_url": "https://drive.google.com/file/d/1EcZSYcXBaaIHcHCL85-4eMTcdKJfAPit/preview",
          "view_url": "https://drive.google.com/open?id=1EcZSYcXBaaIHcHCL85-4eMTcdKJfAPit",
          "download_url": "https://drive.google.com/uc?id=1EcZSYcXBaaIHcHCL85-4eMTcdKJfAPit&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1EcZSYcXBaaIHcHCL85-4eMTcdKJfAPit&sz=w967-h1212-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "RENGGALI RESIDENCE",
          "video_id": "xbx9cvGuuL4",
          "embed_url": "https://www.youtube.com/embed/xbx9cvGuuL4?embed_config=%7B%22enc%22:%22AR6je-lPuFD3b4DVhKG4bOpU32ul5yUEpHsaX7E86v5Yac2YXBY-QozU1pIyoEGbXREaZVbiSRPDtByVRcIpVO88_8s1Qyen__7PSpYmF2DvQA4sMuXISXZgr7r8krvypeqwLmr_onTqmEJpuYXf7CCWGUcNu59sFxZBQNIQqQXq0tasOXDgndlL3n_0tuEFb6XOnHk3ikVUnX215gAHvA_PXb2OB4BZRknDzeJGt6rBtPC_tVyZj8xczJhYGQt3b7AD9jQP4hZG1Q1cS67NwZM4nd-6ceZT_zyAqh6U6sHhxMM_7Nua1ETuUct_5Fh6QeQhU8Gipq2eeLYplwyKykDVzv7ZB6W39dqWj5Z2WzTn5MII%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=xbx9cvGuuL4"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Renggali Residence",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Residence",
        "Renggali Residence",
        "Update Renggali Residence",
        "PROMO TERBARU",
        "Diskon",
        "Langsung Hingga 50 Juta",
        "Gratis",
        ": BPHTB, SHGB, AJB Dan 5% Saldo Bank",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "Hold Maksimal 24 Jam : Blok - No. -",
        "🟥= Free Dapur"
      ],
      "local_image": "downloads/images/Renggali Residence.jpg"
    },
    {
      "project_name": "Taman Anugerah Residence",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/tamananugerah/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQcWe2b3xRQu7pR_3gTN3wm-Y4Rn_4kJEv2n2t5h0TQgNGxxerBsXFQT4bo0EBjfKQcnyPOD-gCY9-VhvtTd5RQn02fTj8rgNRREmwRXU055HRV1tkNq_up4tSQwLUvgl71_IyRzyMC8ixwhpb1YB-XGLgaq2tov3v5L1zxZ2cbGt6M1Bk1jHPqatFvBcaR5DFIaNjkihA9h4VnDSZLcW1wd0vUg1Jqs7ESBOSB6=w1280",
      "promo_summary": "PROMO TERBARU | Gratis | : BPHTB, SHGB, AJB Dan 4% Saldo Bank | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Gratis",
        ": BPHTB, SHGB, AJB Dan 4% Saldo Bank",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP TAR 31 OKT 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O",
          "preview_url": "https://drive.google.com/file/d/10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O/preview",
          "view_url": "https://drive.google.com/open?id=10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O",
          "download_url": "https://drive.google.com/uc?id=10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=10WeoqCzSDXdNjpH__GEEbKp3qOL6C49O&sz=w967-h569-p-k-nu"
        },
        {
          "title": "pl tar fix.pdf",
          "doc_type": "Price List",
          "doc_id": "1X1Gk0_z7VYWiUKh8M-OruWUW9Dzz_rPx",
          "preview_url": "https://drive.google.com/file/d/1X1Gk0_z7VYWiUKh8M-OruWUW9Dzz_rPx/preview",
          "view_url": "https://drive.google.com/open?id=1X1Gk0_z7VYWiUKh8M-OruWUW9Dzz_rPx",
          "download_url": "https://drive.google.com/uc?id=1X1Gk0_z7VYWiUKh8M-OruWUW9Dzz_rPx&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1X1Gk0_z7VYWiUKh8M-OruWUW9Dzz_rPx&sz=w967-h980-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "TAMAN ANUGERAH",
          "video_id": "KwGkTkvNbdA",
          "embed_url": "https://www.youtube.com/embed/KwGkTkvNbdA?embed_config=%7B%22enc%22:%22AR6je-kDg59VyNnZI9QZ04sUuARHCuV4aAOMHN9_mqve2g5RHdBDdQKFaDV1xYHSMPlwxf-drg54pa_KAsGXEitSJ2dFdJipqKD-Uus4_t6l2ze0s3DgO4RhE-eSFJVqckticgCcotbxIcPtQfEdxe4dYq83yPteCA9NNlZtSwS2onPWmNYpAi-TMTZMHmP7cPebRI5qoDU9bXfYyNnM1wsBB-2L_xukZtbuhXSBtxGvA039bp8S__W5-MmWqoIJ02XRn-Joa51bcH14bH2cAhiB4_4YXkhJlXfoJ0zUhKZ7k9D-AnOvaP0hyby7liGmyBXKDsAGNP2_c7Jm1FjICEuzKkaBqRUtsGGseBzrwBbA3_t3%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=KwGkTkvNbdA"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "TAR",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "TAR",
        "Taman Anugerah Residence",
        "Update Taman Anugerah Residence",
        "PROMO TERBARU",
        "Gratis",
        ": BPHTB, SHGB, AJB Dan 4% Saldo Bank",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "SP TAR 31 OKT 24.pdf",
        "Hold Maksimal 24 Jam : Blok - No. -",
        "PRICE LIST",
        "pl tar fix.pdf"
      ],
      "local_image": "downloads/images/Taman Anugerah Residence.jpg"
    },
    {
      "project_name": "Anugerah Renggali",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/anugerahrenggali/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQdZlHKKwPQlkWf1H-bYNYE0UbGRWuxeYdBp-IYqqT_fu1k6FhYK51af6t0TbbeTJ31GY3Tt55pIhRB-7Rv2z2OfJ-R2U4t19y2nXHxVElpFzXIu4aMEojUxfBxDGlRgSHrQ0EOQ2c7-59otan-pvDUAKRunXO9YkH1_aVKQ9D-XDOzbMa2O1V7JWbDwRdDMDeCTi7bC441BDM83uLlTcqvv1VD_Rbgof2bzHvNv_Io=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB Dan | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB Dan",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "Ar des 26.pdf",
          "doc_type": "Dokumen",
          "doc_id": "1UEtKBBavVYdtLD-dMwd4IkKOJlqvMZC9",
          "preview_url": "https://drive.google.com/file/d/1UEtKBBavVYdtLD-dMwd4IkKOJlqvMZC9/preview",
          "view_url": "https://drive.google.com/open?id=1UEtKBBavVYdtLD-dMwd4IkKOJlqvMZC9",
          "download_url": "https://drive.google.com/uc?id=1UEtKBBavVYdtLD-dMwd4IkKOJlqvMZC9&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1UEtKBBavVYdtLD-dMwd4IkKOJlqvMZC9&sz=w715-h470-p-k-nu"
        },
        {
          "title": "Untitled.pdf",
          "doc_type": "Dokumen",
          "doc_id": "1iaURRwovWGzu-gFDqe-g7L7YTG1-UnRt",
          "preview_url": "https://drive.google.com/file/d/1iaURRwovWGzu-gFDqe-g7L7YTG1-UnRt/preview",
          "view_url": "https://drive.google.com/open?id=1iaURRwovWGzu-gFDqe-g7L7YTG1-UnRt",
          "download_url": "https://drive.google.com/uc?id=1iaURRwovWGzu-gFDqe-g7L7YTG1-UnRt&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1iaURRwovWGzu-gFDqe-g7L7YTG1-UnRt&sz=w967-h1167-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "ANUGERAH RENGGALI",
          "video_id": "8EF0oxWUfw8",
          "embed_url": "https://www.youtube.com/embed/8EF0oxWUfw8?embed_config=%7B%22enc%22:%22AR6je-kT88a660tcSIMbS9PKhBaSCu-Dwz6NI0W8CvviWqGcciKu4msQoSlVWGqZxLME7FXCJbCCFlyIU_M6yaEfRaVEzJdeJcdeMUZ96vPaRubpDIVzVOdOM5Dc-Pixjxjc58n14_8S0SBbX5kJsfeU-yCoT9SZPhINLZv-qwn6i2E85Q0z6Kv2f2ymgvmC1ogtoDBOumJ1Pxx040MojdlNnzZMANKACx49q2NHZamqMG1nJn1qLKC4Et2n2uYXCJu3ORpMvqP6dO3X3WXn9cwwg9gujBrYvsd8UKbvTqZK4USiritxeuuQ1HHsnbW28P42U7_nddPjmBCMlMQ6YD9GD9XAGjEKtFBhbZ4exk18IRoo%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=8EF0oxWUfw8"
        }
      ],
      "sheet_links": [],
      "raw_text_snippets": [
        "Anugerah Renggali",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Anugerah Renggali",
        "Anugerah Renggali",
        "Update Anugerah Renggali",
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB Dan",
        "Perpanjangan UWTO",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "PRICE LIST",
        "Ar des 26.pdf",
        "SITE PLAN",
        "Untitled.pdf",
        "Hold Maksimal 24 Jam : Blok - No. -"
      ],
      "local_image": "downloads/images/Anugerah Renggali.jpg"
    },
    {
      "project_name": "Ruko Taman Anugerah",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/rukotamananugerah/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQdHKcJ8kfd45HUgy4_QdSQatkiOyaEyt84IjlWoC1xrzXXv2UUfM8k_2-wOvi_GvufavjJ28cnEMqmUvdcdk8LOlkmYeybVFGct4gLbIm6wManW34kCC1yDPhBVjH6y3fXJiGyjHhJb_FTvqtim8bGT9x4eq67fk7Z1POZiS49ymfG43sC0k_nsAzmDiiUO10kbG_p6wJC25IiAUw2HE7X2wcKfjzB9Qt4K4DC3EkE=w1280",
      "promo_summary": "Promo Sesuai Price List | PROMO TERBARU",
      "promo_details": [
        "Promo Sesuai Price List",
        "PROMO TERBARU"
      ],
      "documents": [
        {
          "title": "SP Ruko Taman Anugerah.pdf",
          "doc_type": "Site Plan",
          "doc_id": "14Jjr4Eu_srGNK2fLzlPS3s_B_qB_O7Nh",
          "preview_url": "https://drive.google.com/file/d/14Jjr4Eu_srGNK2fLzlPS3s_B_qB_O7Nh/preview",
          "view_url": "https://drive.google.com/open?id=14Jjr4Eu_srGNK2fLzlPS3s_B_qB_O7Nh",
          "download_url": "https://drive.google.com/uc?id=14Jjr4Eu_srGNK2fLzlPS3s_B_qB_O7Nh&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=14Jjr4Eu_srGNK2fLzlPS3s_B_qB_O7Nh&sz=w967-h656-p-k-nu"
        },
        {
          "title": "pl ruko taman anugerah.pdf",
          "doc_type": "Price List",
          "doc_id": "1GkVyVk7oFVOI-laaWaTm3unjR3RYWww3",
          "preview_url": "https://drive.google.com/file/d/1GkVyVk7oFVOI-laaWaTm3unjR3RYWww3/preview",
          "view_url": "https://drive.google.com/open?id=1GkVyVk7oFVOI-laaWaTm3unjR3RYWww3",
          "download_url": "https://drive.google.com/uc?id=1GkVyVk7oFVOI-laaWaTm3unjR3RYWww3&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1GkVyVk7oFVOI-laaWaTm3unjR3RYWww3&sz=w967-h656-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [],
      "raw_text_snippets": [
        "Ruko Taman Anugerah",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Ruko Taman Anugerah",
        "Promo Sesuai Price List",
        "PROMO TERBARU",
        "Site Plan",
        "SP Ruko Taman Anugerah.pdf",
        "Price List",
        "pl ruko taman anugerah.pdf",
        "Persyaratan KPR",
        "Kota Mandiri Renggali 2024",
        "Situs Google",
        "Laporkan penyalahgunaan",
        "Detail halaman",
        "Halaman diperbarui",
        "Situs Google",
        "Laporkan penyalahgunaan"
      ],
      "local_image": "downloads/images/Ruko Taman Anugerah.jpg"
    },
    {
      "project_name": "Cluster Ivory",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/kotamandirirenggali/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQe51wgwj4HYv_XFjBHDxMJCAV5iQe7X2pwKM8UqZaJbGLxYJwXInx7aZ5SpdbV-v2zh6OnHNwzhLBRZ95t6YK8hr5ojVd6UVQMJALgz6yq7J_O4UFWUC4iTqYxP0OEwBx_pukRc4iZOalCnEi3-4Iz1sZAXiAAvYhlg7IJRU42j9JEQDJQU45ChEeMBC1gmGo9h9MPkzRJht7QGBu_85OryiIF3u1ir0qR7KmM7894=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, | AJB, | FREE DAPUR & RUANG MAKAN | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB,",
        "AJB,",
        "FREE DAPUR & RUANG MAKAN",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "A.IVORY 2026.pdf",
          "doc_type": "Dokumen",
          "doc_id": "1Gyhuu-jA6d2slxubD837d1R99v6mtLky",
          "preview_url": "https://drive.google.com/file/d/1Gyhuu-jA6d2slxubD837d1R99v6mtLky/preview",
          "view_url": "https://drive.google.com/open?id=1Gyhuu-jA6d2slxubD837d1R99v6mtLky",
          "download_url": "https://drive.google.com/uc?id=1Gyhuu-jA6d2slxubD837d1R99v6mtLky&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1Gyhuu-jA6d2slxubD837d1R99v6mtLky&sz=w967-h1378-p-k-nu"
        },
        {
          "title": "PL IVORY 15 NOV 2026.pdf",
          "doc_type": "Price List",
          "doc_id": "1Nfe4vb58rt9sncuUMl3jGk2srSUiZ8ma",
          "preview_url": "https://drive.google.com/file/d/1Nfe4vb58rt9sncuUMl3jGk2srSUiZ8ma/preview",
          "view_url": "https://drive.google.com/open?id=1Nfe4vb58rt9sncuUMl3jGk2srSUiZ8ma",
          "download_url": "https://drive.google.com/uc?id=1Nfe4vb58rt9sncuUMl3jGk2srSUiZ8ma&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1Nfe4vb58rt9sncuUMl3jGk2srSUiZ8ma&sz=w967-h1297-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "PERUMAHAN KOTA MANDIRI RENGGALI",
          "video_id": "mPB-jegmXGM",
          "embed_url": "https://www.youtube.com/embed/mPB-jegmXGM?embed_config=%7B%22enc%22:%22AR6je-n_AdNEU8sRYCUYshoF0lQnYsf_o0j4RIyQLQ8BTY-FAdoiFiiWvm04HbIusm-kzKkFRXvJkd2jlgNNheY410iYz7xO6Ys8MQENIfD6UIXvl4dX5v6-1hzke2YPTaz_5n2pRSDSE0HZLH_HTlRMP0dxD0c-CdZUyGRTN8KRNEq8wMkzhSjyiw2mcSSMbbkLP1NU4mOW55z9vHR5mEPdqAGcrJMLQwIsQcngmnsvgXufJ1Fy2Mwz5okzPvVUKoyxc6lAq6LRH2EKC1hMZt7-lDv91pFCSw-PlhdkM8esjHczEvoKhsSUXoVhgnftA48xh6VilxVzitiUzPj6SvJWOIYhA8qAuh0HKGP7zxKPDPpv%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=mPB-jegmXGM"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "KMR CLUSTER IVORY",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "KMR CLUSTER IVORY",
        "Update Kota Mandiri Renggali Cluster Ivory",
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB,",
        "AJB,",
        "FREE DAPUR & RUANG MAKAN",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "A.IVORY 2026.pdf",
        "PRICE LIST"
      ],
      "local_image": "downloads/images/Cluster Ivory.jpg"
    },
    {
      "project_name": "Kota Mandiri Renggali Maroon",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/kmrmaroon/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQee0zLfaG4JcwVnrnq3LDCI3gcMGsDp8-XO6MaU3bKNa-AtfWjzMSPjFtCkZWHUormg0GLu0CeVBH7VqlzkPZUZ-qY2wCvvkTTZ-yacE3JnONHTAIsgZPaVmISBvfl6tG_QFvpuS8nKXFfeRVlwaIJ64YfOyhE_8RXbGUkUvhHRIJMHSDVCMeQEK81f82zh_XASnD428td6udil1i-b0TE-JgvgxYF0JxoULmOgTV8=w1280",
      "promo_summary": "PROMO TERBARU | GRATIS: SHGB, AJB, DAN BPHTB KHUSUS KPR | Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "GRATIS: SHGB, AJB, DAN BPHTB KHUSUS KPR",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "KMR MAROON HARGA NORMAL_10 DESEMBER 2026 (1).pdf",
          "doc_type": "Dokumen",
          "doc_id": "1knoosGfkoZNXpKwUT8eJl_iPKc-jR6nC",
          "preview_url": "https://drive.google.com/file/d/1knoosGfkoZNXpKwUT8eJl_iPKc-jR6nC/preview",
          "view_url": "https://drive.google.com/open?id=1knoosGfkoZNXpKwUT8eJl_iPKc-jR6nC",
          "download_url": "https://drive.google.com/uc?id=1knoosGfkoZNXpKwUT8eJl_iPKc-jR6nC&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1knoosGfkoZNXpKwUT8eJl_iPKc-jR6nC&sz=w967-h762-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [],
      "raw_text_snippets": [
        "KMR Maroon",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "KMR Maroon",
        "KOTA MANDIRI RENGGALI",
        "MAROON",
        "Update Kota Mandiri Renggali Maroon",
        "PROMO TERBARU",
        "GRATIS: SHGB, AJB, DAN BPHTB KHUSUS KPR",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "PRICE LIST",
        "KMR MAROON HARGA NORMAL_10 DESEMBER 2026 (1).pdf",
        "Harga Hemat, Investasi Hebat",
        "\"Ingat Rumah Ingat Renggali\"",
        "RENGGALI GROUP",
        "Situs Google",
        "Laporkan penyalahgunaan"
      ],
      "local_image": "downloads/images/Kota Mandiri Renggali Maroon.jpg"
    },
    {
      "project_name": "Cluster Orange",
      "location": "Tembesi",
      "project_url": "https://sites.google.com/view/clusterorange/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQdZFwsR4BBUW7Cr7cCWTaiQCx71XdASWCTz5x3m5LTV7NkgUgqO2q2StU1dt446WpHBBBG5kUPZVbm4UckNCIIKXQ3Wo7Ochyif9duGfzUoodF4B8zIGBc6x_IzmGgkk4deEg4DMDRmP4ylNP_bXT_hx3VwvnYo73dgov4P7RgCt0QcaxZWk5sReX4_pRJ0uj5WtfTngKb-Vc3pgQyu7c0OWAoAjie17bmEofFTy9U=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Promo Launching | Gratis | SHGB, AJ | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Promo Launching",
        "Gratis",
        "SHGB, AJ",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "PK KMR.pdf",
          "doc_type": "Dokumen",
          "doc_id": "1_TfOmkdio9Qh6niBHAwbfXdp-EI-xLSj",
          "preview_url": "https://drive.google.com/file/d/1_TfOmkdio9Qh6niBHAwbfXdp-EI-xLSj/preview",
          "view_url": "https://drive.google.com/open?id=1_TfOmkdio9Qh6niBHAwbfXdp-EI-xLSj",
          "download_url": "https://drive.google.com/uc?id=1_TfOmkdio9Qh6niBHAwbfXdp-EI-xLSj&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1_TfOmkdio9Qh6niBHAwbfXdp-EI-xLSj&sz=w1218-h664-p-k-nu"
        },
        {
          "title": "SP KMR ORANGE 21 MAR 25.pdf",
          "doc_type": "Site Plan",
          "doc_id": "157336vpKSlT5vow3BFAMIunXeS2sBXWA",
          "preview_url": "https://drive.google.com/file/d/157336vpKSlT5vow3BFAMIunXeS2sBXWA/preview",
          "view_url": "https://drive.google.com/open?id=157336vpKSlT5vow3BFAMIunXeS2sBXWA",
          "download_url": "https://drive.google.com/uc?id=157336vpKSlT5vow3BFAMIunXeS2sBXWA&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=157336vpKSlT5vow3BFAMIunXeS2sBXWA&sz=w967-h656-p-k-nu"
        },
        {
          "title": "[REV] PRICE LIST_ORANGE_1 DESEMBER 2026.pdf",
          "doc_type": "Price List",
          "doc_id": "1e91lewrU8UndysApy87CMPg8BmM1otRb",
          "preview_url": "https://drive.google.com/file/d/1e91lewrU8UndysApy87CMPg8BmM1otRb/preview",
          "view_url": "https://drive.google.com/open?id=1e91lewrU8UndysApy87CMPg8BmM1otRb",
          "download_url": "https://drive.google.com/uc?id=1e91lewrU8UndysApy87CMPg8BmM1otRb&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1e91lewrU8UndysApy87CMPg8BmM1otRb&sz=w967-h772-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Cluster Orange",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Cluster Orange",
        "Cluster Orange",
        "Update Cluster Orange",
        "PROMO TERBARU",
        "Diskon",
        "Promo Launching",
        "Cuma 350 juta Cash Tahap 36 Kali",
        "Guarantee Buy Back 400 Juta",
        "Gratis",
        "SHGB, AJ",
        "B, UWTO 2050",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "Unduh Produk Knowledge",
        "PK KMR.pdf"
      ],
      "local_image": "downloads/images/Cluster Orange.jpg"
    },
    {
      "project_name": "Citra Renggali Marina",
      "location": "Simp. Basecamp",
      "project_url": "https://sites.google.com/view/citrarenggalimarina/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQddlFzkbfKcyQR_JbTHMr5vo8jD49ge3KPe1-QN0ZcrQhKyZxQkK0n6WJxuMOJbCZfPxvP55-dsCtYrIN4WndfG5MsdDO7apfue0rzQT9iVm5D3s5fYxxdBPZfIrxwvKLVPCS7M7oPcMGwLSLLjsXlHFHgFtx_IDgIqDaWvwFLwF_hgmSISqUQMh3u931ux07hHZ_79FB0zrRaN9OlVKs_v8YgEcc6pZigH1eYgwqU=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB, BPHTB,  UWTO | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB, BPHTB,  UWTO",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "03.ANYELIR.LURUS.pdf",
          "doc_type": "Dokumen",
          "doc_id": "12De8TuhXkcIMH8DlxRXlRP5t3Dv_o4We",
          "preview_url": "https://drive.google.com/file/d/12De8TuhXkcIMH8DlxRXlRP5t3Dv_o4We/preview",
          "view_url": "https://drive.google.com/open?id=12De8TuhXkcIMH8DlxRXlRP5t3Dv_o4We",
          "download_url": "https://drive.google.com/uc?id=12De8TuhXkcIMH8DlxRXlRP5t3Dv_o4We&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=12De8TuhXkcIMH8DlxRXlRP5t3Dv_o4We&sz=w967-h665-p-k-nu"
        },
        {
          "title": "SP BOUGENVILLE LURUS 24 SEP 24 (1).pdf",
          "doc_type": "Site Plan",
          "doc_id": "199nDhsCZirDaFGQ70PPg9xDxpXchVaB0",
          "preview_url": "https://drive.google.com/file/d/199nDhsCZirDaFGQ70PPg9xDxpXchVaB0/preview",
          "view_url": "https://drive.google.com/open?id=199nDhsCZirDaFGQ70PPg9xDxpXchVaB0",
          "download_url": "https://drive.google.com/uc?id=199nDhsCZirDaFGQ70PPg9xDxpXchVaB0&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=199nDhsCZirDaFGQ70PPg9xDxpXchVaB0&sz=w967-h624-p-k-nu"
        },
        {
          "title": "SP MAWAR DAN DAHLIA LURUS 31 OKT 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "10EBRDtWhWRFNTnYZ8LRuvpN6ytHdNgfP",
          "preview_url": "https://drive.google.com/file/d/10EBRDtWhWRFNTnYZ8LRuvpN6ytHdNgfP/preview",
          "view_url": "https://drive.google.com/open?id=10EBRDtWhWRFNTnYZ8LRuvpN6ytHdNgfP",
          "download_url": "https://drive.google.com/uc?id=10EBRDtWhWRFNTnYZ8LRuvpN6ytHdNgfP&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=10EBRDtWhWRFNTnYZ8LRuvpN6ytHdNgfP&sz=w967-h656-p-k-nu"
        },
        {
          "title": "PL CRM 14 NOV 26.pdf",
          "doc_type": "Price List",
          "doc_id": "1MEWpPFgb86glrdV45GCjZayMphgYypin",
          "preview_url": "https://drive.google.com/file/d/1MEWpPFgb86glrdV45GCjZayMphgYypin/preview",
          "view_url": "https://drive.google.com/open?id=1MEWpPFgb86glrdV45GCjZayMphgYypin",
          "download_url": "https://drive.google.com/uc?id=1MEWpPFgb86glrdV45GCjZayMphgYypin&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1MEWpPFgb86glrdV45GCjZayMphgYypin&sz=w967-h1120-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "Perumahan Renggali Grup Batam",
          "video_id": "6ljiHk5-39Y",
          "embed_url": "https://www.youtube.com/embed/6ljiHk5-39Y?embed_config=%7B%22enc%22:%22AR6je-nDOkZnLv5r8JyrrLEPVdhwlje2lpywwIwuhs_WFgjtD6VdyTel8OspcmDV1zt0w2gC88uIQ3Abc4uvxoHWZp98kWOeuiO7agaLS56shmUSE2b3vqv87FVnBqv-Du718hZGnrD4rqXBRcDf_Jvt3MtHDUhOJLGHGEb0u3uUNQpnDh0e5hOIhnN-0ATI8b4lT-jd1JB28YJbHgwWMl1NItoxm1XNsga35Yr0Ttet13ESd_yJSO8r6vtMpNkuqVjeGwLscqV8b3Syk8EJhGCa2PykJGUO8P9O6dcCXQ5VMKwQ3GW_lgweoqZ5X3BalbpMjerfK4m-co70oKK2K9qg1A8G9F9ZOxKrH41rOE4Tc0s_%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=6ljiHk5-39Y"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Citra Renggali Marina",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Citra Renggali Marina",
        "CITRA RENGGALI MARINA",
        "Update Citra Renggali Marina",
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB, BPHTB,  UWTO",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "03.ANYELIR.LURUS.pdf",
        "SP BOUGENVILLE LURUS 24 SEP 24 (1).pdf",
        "SP MAWAR DAN DAHLIA LURUS 31 OKT 24.pdf"
      ],
      "local_image": "downloads/images/Citra Renggali Marina.jpg"
    },
    {
      "project_name": "Citra Renggali Sakura",
      "location": "Simp. Basecamp",
      "project_url": "https://sites.google.com/view/citra-renggali-sakura/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQcFbgb3t6qABjLv2xOhoZI7TGBJ2xj3XFJu70iJfjcPiAzCCy6d-SakfPD77jqQ_kQEotW1AKJcNwNGqTF-hAO7EoLFpt7jzlDAFc290ZoN-Nu9gyC-ob_k8BZv03hqX-jNooxK82nr3aHK0CF9DDU43eVHKARq9mwz1ufhzpfj1av0PLWdJtpylyFcVkiqU9kxJdQz_DJvrJjmPJAQJG22xXgmGs-Vd5az-6LApUQ=w1280",
      "promo_summary": "PROMO TERBARU | Gratis | : SHGB, | AJB,",
      "promo_details": [
        "PROMO TERBARU",
        "Gratis",
        ": SHGB,",
        "AJB,"
      ],
      "documents": [
        {
          "title": "SP CRM SAKURA 27 MAR 25.pdf",
          "doc_type": "Site Plan",
          "doc_id": "13Q9kYn-iZ4GOoK8SZlm6BdOF-HswZT_l",
          "preview_url": "https://drive.google.com/file/d/13Q9kYn-iZ4GOoK8SZlm6BdOF-HswZT_l/preview",
          "view_url": "https://drive.google.com/open?id=13Q9kYn-iZ4GOoK8SZlm6BdOF-HswZT_l",
          "download_url": "https://drive.google.com/uc?id=13Q9kYn-iZ4GOoK8SZlm6BdOF-HswZT_l&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=13Q9kYn-iZ4GOoK8SZlm6BdOF-HswZT_l&sz=w967-h656-p-k-nu"
        },
        {
          "title": "0124.Pricelist_Renggali_Sakura_010225.pdf",
          "doc_type": "Price List",
          "doc_id": "1psmLHr-LLWC8Ch3Z2mPQhB9uh8DZ_Nuk",
          "preview_url": "https://drive.google.com/file/d/1psmLHr-LLWC8Ch3Z2mPQhB9uh8DZ_Nuk/preview",
          "view_url": "https://drive.google.com/open?id=1psmLHr-LLWC8Ch3Z2mPQhB9uh8DZ_Nuk",
          "download_url": "https://drive.google.com/uc?id=1psmLHr-LLWC8Ch3Z2mPQhB9uh8DZ_Nuk&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1psmLHr-LLWC8Ch3Z2mPQhB9uh8DZ_Nuk&sz=w967-h656-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "Perumahan Renggali Grup Batam",
          "video_id": "6ljiHk5-39Y",
          "embed_url": "https://www.youtube.com/embed/6ljiHk5-39Y?embed_config=%7B%22enc%22:%22AR6je-lC4UMioibKUHwnLKFE2BJYI_szdImpdWUzats6ugg6MR9T4N0wf1TegXBHV8-TOcr4qkemBLwdIxayVJGbcGS4wyxNyEWowFCwPK6p-ihlf9orK0JESXrzTfz8E3rRxL5MqVwytHvNXKHQyXUHUPclFwuSny9SBIL0RjIyAjaZ36r69h4uerMf_2pQEz4Xo_wmt2OBKw0Vk7U-1sAz0pBHiUU5fxd-DrSSS506W_mchB6T6CMGfmpUiGQX03hZTLkd-6S9sfdiHvdDED4p1C1yzTTq1TrKRLFHBt3PKeByLi1M4Gq6YHO9tDvwBwDpyYVNp5uykuDZnp2bvYSZBISyPGBzs30Tj1swRQej3Ez8%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=6ljiHk5-39Y"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Citra Renggali Sakura",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Citra Renggali Sakura",
        "CITRA RENGGALI SAKURA",
        "RENGGALI SAKURA MARINA",
        "PROMO TERBARU",
        "Gratis",
        ": SHGB,",
        "AJB,",
        "UWTO",
        "SITE PLAN SAKURA",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "SP CRM SAKURA 27 MAR 25.pdf",
        "Price List Sakura",
        "0124.Pricelist_Renggali_Sakura_010225.pdf",
        "Persyaratan KPR"
      ],
      "local_image": "downloads/images/Citra Renggali Sakura.jpg"
    },
    {
      "project_name": "Renggali Asoka",
      "location": "Simp. Basecamp",
      "project_url": "https://sites.google.com/view/renggaliasoka/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQfPop9dBkAX8GEw76JjNkikEOX1WDVnyoDdCS-dXxcETJycnGkWEWg_OPI8EkYIATnIEIDS--HCorBw2DDkWgIIzVz4kn-6iBmrH6bTU3bws6_0yExCycUq0QQONHzGnhMTwEQ-8LR57SThf5ieVl0XwcIJr-Qe7BHdS24nVTHNaE-NpNUoWUMzsZo4TJUf9p1MaMaieHluvCXxlmSUgLnJMY5maBUEY76A9OC7Uu8=w1280",
      "promo_summary": "PROMO TERBARUu | Diskon | Gratis | : SHGB, AJB,  UWTO | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARUu",
        "Diskon",
        "Gratis",
        ": SHGB, AJB,  UWTO",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP RENGGALI ASOKA 9 OKT 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1-Wa6oeq1y04Jkc7BFY9P2VboygyHjqDd",
          "preview_url": "https://drive.google.com/file/d/1-Wa6oeq1y04Jkc7BFY9P2VboygyHjqDd/preview",
          "view_url": "https://drive.google.com/open?id=1-Wa6oeq1y04Jkc7BFY9P2VboygyHjqDd",
          "download_url": "https://drive.google.com/uc?id=1-Wa6oeq1y04Jkc7BFY9P2VboygyHjqDd&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1-Wa6oeq1y04Jkc7BFY9P2VboygyHjqDd&sz=w967-h621-p-k-nu"
        },
        {
          "title": "Asoka des 26.pdf",
          "doc_type": "Dokumen",
          "doc_id": "1Yh_-KyAtdnQuvzmmTLXcRZEMMMFJeC68",
          "preview_url": "https://drive.google.com/file/d/1Yh_-KyAtdnQuvzmmTLXcRZEMMMFJeC68/preview",
          "view_url": "https://drive.google.com/open?id=1Yh_-KyAtdnQuvzmmTLXcRZEMMMFJeC68",
          "download_url": "https://drive.google.com/uc?id=1Yh_-KyAtdnQuvzmmTLXcRZEMMMFJeC68&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1Yh_-KyAtdnQuvzmmTLXcRZEMMMFJeC68&sz=w967-h800-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "Perumahan Renggali Grup Batam",
          "video_id": "6ljiHk5-39Y",
          "embed_url": "https://www.youtube.com/embed/6ljiHk5-39Y?embed_config=%7B%22enc%22:%22AR6je-mGwIdvsWjQADTX98avHhQPrrTQiYOORTMCxFyzw5j9FMRL7VpZC2gDn8zYkSpwwb74ofxbaq7ZPNYOhHGKA9GWsHSbGD21dyp5KYlmYubClaHyGcpYgaS_tLX012vTsamOJ0gSftYKh0RR5D8vr1OlLm13Rmh18mJ4lv-FPF0jCX6yOgbuuXII-qkbnuWD5Sn5TcyoX2epN1KxG2ddJVQFt2FrUx_E81qGt---LQ5o05h8RJTCSTSjUa5oqyCwC35Y2-oLDNYhj95MaKN6jHOpKbir9t0ysp2UOZ5NOpmB04LXvFZJJRhE3pKqobC0zL0aCxzFPZExxTKfTWNuaIqhEWdVaR1qM2KnfUj4b-PC%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=6ljiHk5-39Y"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Renggali Asoka",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Asoka",
        "Renggali Asoka",
        "Update Renggali Asoka",
        "PROMO TERBARUu",
        "Diskon",
        "Gratis",
        ": SHGB, AJB,  UWTO",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "SP RENGGALI ASOKA 9 OKT 24.pdf",
        "Hold Maksimal 24 Jam : Blok - No. -",
        "PRICE LIST"
      ],
      "local_image": "downloads/images/Renggali Asoka.jpg"
    },
    {
      "project_name": "Renggali Fantasy Namsan",
      "location": "Simp. Basecamp",
      "project_url": "https://sites.google.com/view/renggalifantasy/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQe5XmuWTy9XMuLvIa__tBNCMreDM25eTxuS7mxSq75TD1fZZmw38N93IBPYFyB_fcVjYd0NOParNB6WyH6nGmR-78aewDkZ8nw15gKmDyOyAafirn-VTvwSZhuIkjztbkn1Cw4kjybCPUYNPRsl7j37O1pVRJtp5nrKp5kydJd7_jeOK4xjC8FrUg0gzOS_CPD7NGJKgyyLTsDr31cdWoALHJRIpQzwaziRZg=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB, UWTO, FREE DAPUR & RUANG MAKAN | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB, UWTO, FREE DAPUR & RUANG MAKAN",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "PL FANTASY 14 NOV 26.pdf",
          "doc_type": "Price List",
          "doc_id": "12GYlR-hby9u5XCKSYcu7VJhZK0PMkttw",
          "preview_url": "https://drive.google.com/file/d/12GYlR-hby9u5XCKSYcu7VJhZK0PMkttw/preview",
          "view_url": "https://drive.google.com/open?id=12GYlR-hby9u5XCKSYcu7VJhZK0PMkttw",
          "download_url": "https://drive.google.com/uc?id=12GYlR-hby9u5XCKSYcu7VJhZK0PMkttw&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=12GYlR-hby9u5XCKSYcu7VJhZK0PMkttw&sz=w967-h922-p-k-nu"
        },
        {
          "title": "SITE PLAN RNM 31 MEI 25.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1QoTz42TDg7d7m35bWNsZ7TbBla0apN02",
          "preview_url": "https://drive.google.com/file/d/1QoTz42TDg7d7m35bWNsZ7TbBla0apN02/preview",
          "view_url": "https://drive.google.com/open?id=1QoTz42TDg7d7m35bWNsZ7TbBla0apN02",
          "download_url": "https://drive.google.com/uc?id=1QoTz42TDg7d7m35bWNsZ7TbBla0apN02&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1QoTz42TDg7d7m35bWNsZ7TbBla0apN02&sz=w967-h638-p-k-nu"
        },
        {
          "title": "SITE PLAN RFM 16 NOV 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "11Qzrg-0_wM7cl646l_J-rfFTuiLcVoTD",
          "preview_url": "https://drive.google.com/file/d/11Qzrg-0_wM7cl646l_J-rfFTuiLcVoTD/preview",
          "view_url": "https://drive.google.com/open?id=11Qzrg-0_wM7cl646l_J-rfFTuiLcVoTD",
          "download_url": "https://drive.google.com/uc?id=11Qzrg-0_wM7cl646l_J-rfFTuiLcVoTD&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=11Qzrg-0_wM7cl646l_J-rfFTuiLcVoTD&sz=w967-h641-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "Rumah Subsidi Batu Aji",
          "video_id": "7zCvCtqLjwY",
          "embed_url": "https://www.youtube.com/embed/7zCvCtqLjwY?embed_config=%7B%22enc%22:%22AR6je-lBmcRrH3vPPaRiyz_ATcBDQ6EIdi57xuyKRlL2cXY_ZYHBSfdpthpryhX0Tqk2zhf9yoSsn6fDDN8nKHXGk43bO7aSN6BEXdSLsgqeZvjuKxKD0oHxFgJ4L_bmnpvHjZaq9UUGH9ml_y3bnbnR7FOEscGTUPEpAd4leQsJbk7JZIbP-rtNhQkOS-GcJntQJALe6_7-XBUMIHujei8AvPibxy47kZc1_Pig9fBWv8kGMXIyY5Sz856jeOPDrntGBi10zhv4bIj7ShJoc-At4Cc3JcYjQrwsqEBer0g25WbpLJNKUzWBnF2WZTLkQhXE72D5SAkH3Pw2pFTcsomzFoxp-_tp8myy3NxXUDNNSEC6%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=7zCvCtqLjwY"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Fantasy-Namsan",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Fantasy-Namsan",
        "Renggali Fantasy & Namsan",
        "Update Renggali Namsan",
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB, UWTO, FREE DAPUR & RUANG MAKAN",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "Update Renggali Renggali Fantasy",
        "rice List",
        "PL FANTASY 14 NOV 26.pdf",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek",
        "yang terjual Setelah Up Date"
      ],
      "local_image": "downloads/images/Renggali Fantasy Namsan.jpg"
    },
    {
      "project_name": "Perumahaan & Ruko Sumberindo",
      "location": "Tanjung Uncang",
      "project_url": "https://sites.google.com/view/sumberindo/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQckPdbxwPutaSoYtqwCS8DwYtVlDfQaIltoPZDaGNazQgcqPR_GYw-8G6nfb4vPm1k1VWCsBfLozS4R0pZgSFxGElO1ZdDc4LXZuCOB6IXWobQ4UrvyR-Zi2XdX9hYl8-oxQoYz-TFCzuhmYKDzDSSfF_mBlERO0td8ZCR61nU4oh8XvuavavLD_eUg7zhj5JoBlsZClQnMSUwEFYP3doq5B5J8ig3JrEKuPVMI=w1280",
      "promo_summary": "FREE REPAIR | Gratis | : SHGB, AJB, | BPHTB | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "FREE REPAIR",
        "Gratis",
        ": SHGB, AJB,",
        "BPHTB",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP SUMBERINDO TJ UNCANG 2026.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1DZ8VOoRwL-GshgXqwtkerWxc597Lvjc6",
          "preview_url": "https://drive.google.com/file/d/1DZ8VOoRwL-GshgXqwtkerWxc597Lvjc6/preview",
          "view_url": "https://drive.google.com/open?id=1DZ8VOoRwL-GshgXqwtkerWxc597Lvjc6",
          "download_url": "https://drive.google.com/uc?id=1DZ8VOoRwL-GshgXqwtkerWxc597Lvjc6&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1DZ8VOoRwL-GshgXqwtkerWxc597Lvjc6&sz=w967-h715-p-k-nu"
        },
        {
          "title": "PL SUMBERINDO 14 NOV 26.pdf",
          "doc_type": "Price List",
          "doc_id": "1j_4plt739o4XBgR3Qm5fpZj6C1BTycGT",
          "preview_url": "https://drive.google.com/file/d/1j_4plt739o4XBgR3Qm5fpZj6C1BTycGT/preview",
          "view_url": "https://drive.google.com/open?id=1j_4plt739o4XBgR3Qm5fpZj6C1BTycGT",
          "download_url": "https://drive.google.com/uc?id=1j_4plt739o4XBgR3Qm5fpZj6C1BTycGT&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1j_4plt739o4XBgR3Qm5fpZj6C1BTycGT&sz=w967-h1141-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Sumberindo",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Sumberindo",
        "Ruko & Perumahan Sumberindo",
        "Update R",
        "uko & Perumahan Sumberindo",
        "PR",
        "OMO",
        "ERBARU",
        "FREE REPAIR",
        "Gratis",
        ": SHGB, AJB,",
        "BPHTB",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date"
      ],
      "local_image": "downloads/images/Perumahaan & Ruko Sumberindo.jpg"
    },
    {
      "project_name": "Renggali Sitalasari",
      "location": "Nongsa",
      "project_url": "https://sites.google.com/view/renggali-sitalasari/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQdzXVDYwrqDy7zAH_Cdi63vkk4e4IYilXvqmR2APR9ndtNpjKga0dKhYWnhVNd8IT1tMOZ2AUGdJK1kdW7RbKd_4ropr8SykcLahNcdH-PnlNSwsRZEj1F-e7HKhAKB3dlnPsM9oefFMz0Ne_3vEtpKSldwIzv6HPN9Xh7KjJimBLnrGryw8Er4UQdhnfgIrTurrYNyJxmD5oSIBxNE49UYHueZsJw4GdXVQvWsAPs=w1280",
      "promo_summary": "PROMO TERBARU | GRATIS: AJB, SHGB | Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "GRATIS: AJB, SHGB",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SITEPLAN SITALASARI 25-7-2026.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1uf96zcQufamiPNOQdHLuJWrBmey1ysjt",
          "preview_url": "https://drive.google.com/file/d/1uf96zcQufamiPNOQdHLuJWrBmey1ysjt/preview",
          "view_url": "https://drive.google.com/open?id=1uf96zcQufamiPNOQdHLuJWrBmey1ysjt",
          "download_url": "https://drive.google.com/uc?id=1uf96zcQufamiPNOQdHLuJWrBmey1ysjt&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1uf96zcQufamiPNOQdHLuJWrBmey1ysjt&sz=w967-h1534-p-k-nu"
        },
        {
          "title": "PL SITALASARI 19 Desember 2026.pdf",
          "doc_type": "Price List",
          "doc_id": "1ECN8oLxaLDjDbcamBnR7kC3FxFmXdkJP",
          "preview_url": "https://drive.google.com/file/d/1ECN8oLxaLDjDbcamBnR7kC3FxFmXdkJP/preview",
          "view_url": "https://drive.google.com/open?id=1ECN8oLxaLDjDbcamBnR7kC3FxFmXdkJP",
          "download_url": "https://drive.google.com/uc?id=1ECN8oLxaLDjDbcamBnR7kC3FxFmXdkJP&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1ECN8oLxaLDjDbcamBnR7kC3FxFmXdkJP&sz=w967-h1028-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [],
      "raw_text_snippets": [
        "Renggali Sitalasari",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Sitalasari",
        "Renggali Sitalasari",
        "Update Renggali Sitalasari Nongsa",
        "PROMO TERBARU",
        "GRATIS: AJB, SHGB",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "SITEPLAN SITALASARI 25-7-2026.pdf",
        "PRICE LIST",
        "PL SITALASARI 19 Desember 2026.pdf",
        "GAMBAR LOKASI PROYEK RENGGALI SITALASARI",
        "GOOGLE MAPS LOKASI RENGGALI SITALASARI",
        "Solusi Hunian Terjangkau dengan Gaya Modern dan Lokasi Strategis",
        "\"Ingat Rumah Ingat Renggali\"",
        "RENGGALI GROUP"
      ],
      "local_image": "downloads/images/Renggali Sitalasari.jpg"
    },
    {
      "project_name": "Renggali Nongsa",
      "location": "Nongsa",
      "project_url": "https://sites.google.com/view/renggali-nongsa/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQcVobZw1_7DH71cGaRZA0fOLkdpPCPae3GAe-5cD8z-PSz_hl_3sifeRHGikYmTasHZ5dqJj_7U5xQWCgYv0pdQXxoSBPGnjvbNcES4ful6N7ASx5os88IV9-7cJX3jlT3m1Hz_1ERmPvdUDRpUs2gUpUtr0WXmpG7RcKkqQoR-XSnt0ZYYGht9Vx7YfVhY0jn40PN0juvBcjbVmTVTk3A8LafzbO2trQlPEW6SsJA=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB,  BPHTB | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB,  BPHTB",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP PRN 1 NOV 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1e4x1f6I1XayxO_IAM0qWiYKDgAZNHSTI",
          "preview_url": "https://drive.google.com/file/d/1e4x1f6I1XayxO_IAM0qWiYKDgAZNHSTI/preview",
          "view_url": "https://drive.google.com/open?id=1e4x1f6I1XayxO_IAM0qWiYKDgAZNHSTI",
          "download_url": "https://drive.google.com/uc?id=1e4x1f6I1XayxO_IAM0qWiYKDgAZNHSTI&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1e4x1f6I1XayxO_IAM0qWiYKDgAZNHSTI&sz=w967-h471-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Renggali Nongsa",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Nongsa",
        "Renggali Nongsa",
        "Update Renggali",
        "Nongsa",
        "PROMO TERBARU",
        "Diskon",
        "Langsung : ...",
        "Gratis",
        ": SHGB, AJB,  BPHTB",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "SP PRN 1 NOV 24.pdf"
      ],
      "local_image": "downloads/images/Renggali Nongsa.jpg"
    },
    {
      "project_name": "Renggali Khalifa",
      "location": "Batu Besar",
      "project_url": "https://sites.google.com/view/renggalikhalifa/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQctxpUVkoXkpY29SoMjydfEpJRdQLOifgjfwI1e-0VSIHopKS-ept7tbxuRiozqIoRMLspWggGa_5mRXGj_OzPx9utmY19_R7W3J3M9WU2WcwIedpl20rkJaxiqkA3ls-50XMbrCv9O-oYKJn46KPi5Q8QmYcy1baww5SMs-ePXu0Eqt6J0iyhVRJp-PQy-h-g6Dl2jmjMkezJ_PBKrfpcG24iWPDUIDSK8JaA71oc=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB,  BPH | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB,  BPH",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP AL-KHALIFA 24 SEP 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1NMOG-mXsV_vbXOYwNeVICPRSui5rxr6-",
          "preview_url": "https://drive.google.com/file/d/1NMOG-mXsV_vbXOYwNeVICPRSui5rxr6-/preview",
          "view_url": "https://drive.google.com/open?id=1NMOG-mXsV_vbXOYwNeVICPRSui5rxr6-",
          "download_url": "https://drive.google.com/uc?id=1NMOG-mXsV_vbXOYwNeVICPRSui5rxr6-&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1NMOG-mXsV_vbXOYwNeVICPRSui5rxr6-&sz=w967-h918-p-k-nu"
        },
        {
          "title": "PL KHALIFA 15 NOV 2026.pdf",
          "doc_type": "Price List",
          "doc_id": "1NkkuyNW4fqxvRwer4My5nJqkxADvPSx7",
          "preview_url": "https://drive.google.com/file/d/1NkkuyNW4fqxvRwer4My5nJqkxADvPSx7/preview",
          "view_url": "https://drive.google.com/open?id=1NkkuyNW4fqxvRwer4My5nJqkxADvPSx7",
          "download_url": "https://drive.google.com/uc?id=1NkkuyNW4fqxvRwer4My5nJqkxADvPSx7&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1NkkuyNW4fqxvRwer4My5nJqkxADvPSx7&sz=w967-h1150-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "Menang Banyak",
          "video_id": "nXcY6qavGro",
          "embed_url": "https://www.youtube.com/embed/nXcY6qavGro?embed_config=%7B%22enc%22:%22AR6je-lNna70urYuu1_YXP6yZSiDMRpckW8PA4yrT8m92RiuYmRu7OwF0ljeorLETfg0AvDi1j7OeskbWXZeCxybDazlsZ52nwNhSu54wAwR3Hgc5IiXYhzU2CNUtbQndH8Mdf52rQfSerAIFt1AyljHrdw9wT6lTTTyXuc0iItqde2uKIOz9ZQk98nO2VaR4q8zhDXKm0bHobM6Wb2tCZFSCw8ejN8hsWyXnIf7jiSApkU-jmmsO-_4O_XQEQpxynkWWgL6AnQ-KL0K_pNICSTnY257VHGOUDy4xlbQAcpLTXRD91HIF5163QvCGNrVq387jDrTiXKKH10ETVNCKDlex22y3olNuST4MZkgHNe_6R3c%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=nXcY6qavGro"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Renggali Khalifa",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Khalifa",
        "Renggali Khalifa",
        "Update Renggali Khalifa",
        "PROMO TERBARU",
        "Diskon",
        "Langsung",
        ": ...",
        "Gratis",
        ": SHGB, AJB,  BPH",
        "TB",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI"
      ],
      "local_image": "downloads/images/Renggali Khalifa.jpg"
    },
    {
      "project_name": "Renggali Nongsa viory",
      "location": "Nongsa",
      "project_url": "https://sites.google.com/view/renggalinongsaviory/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQdXbIoS3dmFG6ZoecSoPj9_u9v9fPO9phn86xjZwNCnt_G56L9hbMSh3AWzBXQCPs9AmibT7bjASTO3_2QcKnkvmMDYHZX_r1lZln4LXpaMGPaFjnptnSYD5hGpD7C85m1Z98uKrzqIYBJy4a6JTuEPtY0ZoPF49Lln1p4x2s_co2Ldbmvmk7T_1usdG3F2OmV66LEribIv2Qy1yjrkOYMptTafGlTeBW8K=w1280",
      "promo_summary": "PROMO TERBARU | FREE | FREE  SMART DOOR LOCK | Gratis | : SHGB, AJB,  BPHTB | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "FREE",
        "FREE  SMART DOOR LOCK",
        "Gratis",
        ": SHGB, AJB,  BPHTB",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SITEPLAN RENGGALI NONGSAVIORY.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1fhf7qfjS07lLfro1eIFU4pobEATykigZ",
          "preview_url": "https://drive.google.com/file/d/1fhf7qfjS07lLfro1eIFU4pobEATykigZ/preview",
          "view_url": "https://drive.google.com/open?id=1fhf7qfjS07lLfro1eIFU4pobEATykigZ",
          "download_url": "https://drive.google.com/uc?id=1fhf7qfjS07lLfro1eIFU4pobEATykigZ&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1fhf7qfjS07lLfro1eIFU4pobEATykigZ&sz=w967-h939-p-k-nu"
        },
        {
          "title": "PL VIORY 10 NOV 26.pdf",
          "doc_type": "Price List",
          "doc_id": "1jI_9fN8qmZPQrJujFUNNhlcMOgTM0iEK",
          "preview_url": "https://drive.google.com/file/d/1jI_9fN8qmZPQrJujFUNNhlcMOgTM0iEK/preview",
          "view_url": "https://drive.google.com/open?id=1jI_9fN8qmZPQrJujFUNNhlcMOgTM0iEK",
          "download_url": "https://drive.google.com/uc?id=1jI_9fN8qmZPQrJujFUNNhlcMOgTM0iEK&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1jI_9fN8qmZPQrJujFUNNhlcMOgTM0iEK&sz=w967-h913-p-k-nu"
        }
      ],
      "videos": [],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "Renggali Nongsa Viory",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "Renggali Nongsa Viory",
        "Renggali Nongsa Viory",
        "Update Renggali",
        "Nongsa Viory",
        "PROMO TERBARU",
        "FREE",
        "DAPUR",
        "FREE  SMART DOOR LOCK",
        "Gratis",
        ": SHGB, AJB,  BPHTB",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI"
      ],
      "local_image": "downloads/images/Renggali Nongsa viory.jpg"
    },
    {
      "project_name": "Renggali Visco",
      "location": "Sei Daun - Piayu",
      "project_url": "https://sites.google.com/view/renggalivisco/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQe3Uyi8a5vHuutw8U20I6NbYQ4Pd1cwB07ikDqlhhDuG-4iSwZm8TGQoU0v79jcglpn62YYHF5EVU2QXvrLL4ULU1RqzngXqVEbhaUPV13Kp_PIHJvQtjuqNrf028S1nvNp8zYyAxD13w3XPnOoSgf_ubGqXMlALeGwGdx7tqPy3PULlQ4KIq83dsAA8Me_msGxMSgkl3SKsry0GJ0aWzNUNPaZK6u1xJBNyatLLO4=w1280",
      "promo_summary": "PROMO TERBARU | Diskon | Gratis | : SHGB, AJB Dan ( | BPHTB - Unit Hook) | : Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB Dan (",
        "BPHTB - Unit Hook)",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP PR VISCO 9 OKT 24.pdf",
          "doc_type": "Site Plan",
          "doc_id": "11QQua4aXHb4kTrzVo23Z0S5HslDpgDVZ",
          "preview_url": "https://drive.google.com/file/d/11QQua4aXHb4kTrzVo23Z0S5HslDpgDVZ/preview",
          "view_url": "https://drive.google.com/open?id=11QQua4aXHb4kTrzVo23Z0S5HslDpgDVZ",
          "download_url": "https://drive.google.com/uc?id=11QQua4aXHb4kTrzVo23Z0S5HslDpgDVZ&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=11QQua4aXHb4kTrzVo23Z0S5HslDpgDVZ&sz=w967-h656-p-k-nu"
        },
        {
          "title": "PRICE LIST_VISCO_15 NOV 2026.pdf",
          "doc_type": "Price List",
          "doc_id": "1cV2cNDLgiEaeziQ2frFdov9qYIdCUXPg",
          "preview_url": "https://drive.google.com/file/d/1cV2cNDLgiEaeziQ2frFdov9qYIdCUXPg/preview",
          "view_url": "https://drive.google.com/open?id=1cV2cNDLgiEaeziQ2frFdov9qYIdCUXPg",
          "download_url": "https://drive.google.com/uc?id=1cV2cNDLgiEaeziQ2frFdov9qYIdCUXPg&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1cV2cNDLgiEaeziQ2frFdov9qYIdCUXPg&sz=w967-h1120-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "INGAT RUMAH, INGAT RENGGALI",
          "video_id": "uU3lWpaF7PQ",
          "embed_url": "https://www.youtube.com/embed/uU3lWpaF7PQ?embed_config=%7B%22enc%22:%22AR6je-l6Dn1IZs0h6fZLne25URs688Nid1enJlFf9Yih2OiSC_tkB2jXrdvta127siNXxkHY5rRGmQo5dA7sFTPFjv6-yQDytg3hUomSGjk-NKVN49Y937ycUj3gYspXROc8nR21hr6JqVyjNXbuJgpK-9mUXg_mMLywE925-KEPDuueVPecUr58_yar2weRAPpcnZdyu3KHHHoOdHz6ESHtLTXDdxmLLqIbhVhGNC1Z1OVfotmYu2dPs_ga98630oIJvVQa7rmlLc4z9iwCKXqoQGI97NSy73-upPl5Fi0dKf-IcHH_2a3EcCDmd-eJgQGZGxX7R1ud9J6Y1cqUYeBY6OWj2-_UdyqZZ2-2DspGh3S_%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=uU3lWpaF7PQ"
        }
      ],
      "sheet_links": [
        "https://docs.google.com/spreadsheets/d/194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8/edit?gid=1761929285#gid=1761929285"
      ],
      "raw_text_snippets": [
        "RENGGALI VISCO",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "RENGGALI VISCO",
        "RENGGALI VISCO",
        "Update Renggali Visco",
        "PROMO TERBARU",
        "Diskon",
        "Gratis",
        ": SHGB, AJB Dan (",
        "BPHTB - Unit Hook)",
        "NOTE",
        ": Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "Otomatis Up Date. Untuk cek yang terjual Setelah Up Date",
        "KLIK DISINI",
        "SP PR VISCO 9 OKT 24.pdf",
        "Hold Maksimal 24 Jam : Blok - No. -"
      ],
      "local_image": "downloads/images/Renggali Visco.jpg"
    },
    {
      "project_name": "Renggali Silimakuta",
      "location": "Putri Hijau",
      "project_url": "https://sites.google.com/view/renggalisilimakuta/home",
      "image_url": "https://sites.google.com/sitesv-images-rt/APXyLQcJr05O1Hn0DRY-C_4nFlPkt-1Q6fXp8zelrPjwGWzcNM0MMptPAqT-EB3k1-9Yc8fHp4Ndt6lU4bOkzenUSKkWgOhHnXYI_4fRtKaZpz9kBE-jhpIWRxrFAU3j3UTj0sXGKkuZjouFmaHJjb3amYZSH6YLflmCa_evf2M9h0DJ7ieG6oLJgM5XJqvP4JyNT-1Y2nk4AYuuM-6akOZICw2DARKh7zj0MHv7DzklOJ4=w1280",
      "promo_summary": "PROMO TERBARU | GRATIS: AJB, SHGB | Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
      "promo_details": [
        "PROMO TERBARU",
        "GRATIS: AJB, SHGB",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!"
      ],
      "documents": [
        {
          "title": "SP PUTRI HIJAU.pdf",
          "doc_type": "Site Plan",
          "doc_id": "1RsPS2ua0ruXHSDlcxN5gVivADq1l3mbG",
          "preview_url": "https://drive.google.com/file/d/1RsPS2ua0ruXHSDlcxN5gVivADq1l3mbG/preview",
          "view_url": "https://drive.google.com/open?id=1RsPS2ua0ruXHSDlcxN5gVivADq1l3mbG",
          "download_url": "https://drive.google.com/uc?id=1RsPS2ua0ruXHSDlcxN5gVivADq1l3mbG&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1RsPS2ua0ruXHSDlcxN5gVivADq1l3mbG&sz=w1218-h1079-p-k-nu"
        },
        {
          "title": "PriceList SilimaKuta.pdf",
          "doc_type": "Price List",
          "doc_id": "1jlr3UX9E1-sycXj9XBsj3iJ3r2znpuqs",
          "preview_url": "https://drive.google.com/file/d/1jlr3UX9E1-sycXj9XBsj3iJ3r2znpuqs/preview",
          "view_url": "https://drive.google.com/open?id=1jlr3UX9E1-sycXj9XBsj3iJ3r2znpuqs",
          "download_url": "https://drive.google.com/uc?id=1jlr3UX9E1-sycXj9XBsj3iJ3r2znpuqs&export=download",
          "thumbnail_url": "https://drive.google.com/thumbnail?id=1jlr3UX9E1-sycXj9XBsj3iJ3r2znpuqs&sz=w1218-h1138-p-k-nu"
        }
      ],
      "videos": [
        {
          "title": "INGAT RUMAH, INGAT RENGGALI",
          "video_id": "wHe2Pdh2DGU",
          "embed_url": "https://www.youtube.com/embed/wHe2Pdh2DGU?embed_config=%7B%22enc%22:%22AR6je-m0xrfCQnps_QSBjTB9AXUJaNqR-kvqBDEeBmVIResyZQZL2dDh167KUBjq8aXSOhm1XEYaa39REFd0HpDibov94hVuRiQHUMpuPQ8SIUrtOpcBHHreEW5bgRvVqb-RQZFEh1GqqK8zrNDeOpKKZ3SGD556wEpUFsoxridNXD5iH3n8NkCWIJORh2xrPPW-z5O_O8g63OCU8g6takyCrg6Ouma-UUqfXUoTENTULKlEPenhfwsWHsYPxKqjcSNX4-JxMg0QJwvAlmTbSWaMnTlCIkAiQTNhQe6HWcSL_Dz_uc3BjU_idda8C90VJTr3XMZU8dATec_D_cO8eYl6kTWG-Y6L6TmXfEuMkTL4fNUn%22%7D&enablejsapi=1&errorlinks=1&origin=https://sites.google.com&vl=1",
          "watch_url": "https://www.youtube.com/watch?v=wHe2Pdh2DGU"
        }
      ],
      "sheet_links": [],
      "raw_text_snippets": [
        "SILIMAKUTA",
        "Telusuri situs ini",
        "File yang Disematkan",
        "Langsung ke konten utama",
        "Langsung ke menu navigasi",
        "SILIMAKUTA",
        "RENGGALI SILIMAKUTA",
        "UPDATE RENGGALI SILIMAKUTA",
        "PUTRI HIJAU",
        "PROMO TERBARU",
        "GRATIS: AJB, SHGB",
        "Promo & Harga Bisa Berubah Sewaktu-waktu, Cek Sesering Mungkin!",
        "SITE PLAN",
        "SP PUTRI HIJAU.pdf",
        "PRICE LIST",
        "PriceList SilimaKuta.pdf",
        "GAMBAR LOKASI PROJEK",
        "GOOGLE MAPS RENGGALI SILIMAKUTA",
        "Solusi Hunian Terjangkau dengan Gaya Modern dan Lokasi Strategis",
        "\"Ingat Rumah Ingat Renggali\""
      ],
      "local_image": "downloads/images/Renggali Silimakuta.jpg"
    }
  ],
  "booking_spreadsheet_url": "https://drive.google.com/open?id=194exWHm5wMBM-xMicWFcSmn_PesODCq0Wf7Dx7tPyH8",
  "booking_records_count": 63,
  "booking_records": [
    {
      "NO": 1,
      "TGL BOOKING": "01-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "SONIA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PAR",
      "BLOK": "C3",
      "NOMOR": "16",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 2,
      "TGL BOOKING": "01-12-2026",
      "JANGKA_WAKTU": 60.0,
      "SALES": "NELSON",
      "NAMA_KONSUMEN": "LUKMAN MARDI",
      "PERUMAHAN": "PAR",
      "BLOK": "C6",
      "NOMOR": "12A",
      "KETERANGAN_PROSES": "CASH TAHAP",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 3,
      "TGL BOOKING": "01-12-2026",
      "JANGKA_WAKTU": 10.0,
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "ARJUN PRATAMA",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "12",
      "KETERANGAN_PROSES": "CICIL UM ",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 4,
      "TGL BOOKING": "01-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RDA",
      "NOMOR": "02",
      "KETERANGAN_PROSES": "VALEN",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 5,
      "TGL BOOKING": "02-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSL",
      "NOMOR": "03",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 6,
      "TGL BOOKING": "02-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSL",
      "NOMOR": "05",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 7,
      "TGL BOOKING": "02-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NONGSA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRA",
      "BLOK": "RSA",
      "NOMOR": "7",
      "KETERANGAN_PROSES": "STEFANI",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 8,
      "TGL BOOKING": "03-12-2026",
      "JANGKA_WAKTU": 1.0,
      "SALES": "AIR AGENCY",
      "NAMA_KONSUMEN": "LENNI MARLINA SIREGAR",
      "PERUMAHAN": "PAR",
      "BLOK": "C5",
      "NOMOR": "10",
      "KETERANGAN_PROSES": "CASH KERAS ",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 9,
      "TGL BOOKING": "04-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "SONIA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "CRM",
      "BLOK": "AJ",
      "NOMOR": "14",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 10,
      "TGL BOOKING": "04-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSB",
      "NOMOR": "15",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 11,
      "TGL BOOKING": "04-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRA",
      "BLOK": "RSA",
      "NOMOR": "5",
      "KETERANGAN_PROSES": "ABDUL",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 12,
      "TGL BOOKING": "05-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRA",
      "BLOK": "RSG",
      "NOMOR": "14",
      "KETERANGAN_PROSES": "VALEN",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 13,
      "TGL BOOKING": "05-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "15",
      "KETERANGAN_PROSES": "GIANTY",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 14,
      "TGL BOOKING": "05-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "CRM",
      "BLOK": "AJ",
      "NOMOR": "16",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 15,
      "TGL BOOKING": "05-12-2026",
      "JANGKA_WAKTU": 10.0,
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "KURSANI",
      "PERUMAHAN": "RSN",
      "BLOK": "SSB",
      "NOMOR": "16",
      "KETERANGAN_PROSES": "CICIL UM",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 16,
      "TGL BOOKING": "06-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NONGSA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSB",
      "NOMOR": "17",
      "KETERANGAN_PROSES": "STEFANI",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 17,
      "TGL BOOKING": "06-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RDG",
      "NOMOR": "37",
      "KETERANGAN_PROSES": "SARIMA",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 18,
      "TGL BOOKING": "07-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSL",
      "NOMOR": "11",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 19,
      "TGL BOOKING": "07-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "16",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 20,
      "TGL BOOKING": "07-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "17",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 21,
      "TGL BOOKING": "07-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NURSANI",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "CRM",
      "BLOK": "AI",
      "NOMOR": "23",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 22,
      "TGL BOOKING": "08-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "MELVA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "AC",
      "NOMOR": "13",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 23,
      "TGL BOOKING": "08-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "SONIA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSB",
      "NOMOR": "11",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 24,
      "TGL BOOKING": "08-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "OE",
      "NOMOR": "07",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 25,
      "TGL BOOKING": "08-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PAR",
      "BLOK": "C3",
      "NOMOR": "14",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 26,
      "TGL BOOKING": "09-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSB",
      "NOMOR": "09",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 27,
      "TGL BOOKING": "09-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NELSON",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PAR",
      "BLOK": "CK",
      "NOMOR": "2",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 28,
      "TGL BOOKING": "09-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "SONIA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RD2",
      "NOMOR": "12",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 29,
      "TGL BOOKING": "10-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "BA",
      "NOMOR": "02",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 30,
      "TGL BOOKING": "10-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRA",
      "BLOK": "RSI",
      "NOMOR": "13",
      "KETERANGAN_PROSES": "RSI 5",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 31,
      "TGL BOOKING": "10-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSI",
      "NOMOR": "12",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 32,
      "TGL BOOKING": "11-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "MELVA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "AA",
      "NOMOR": "06",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 33,
      "TGL BOOKING": "11-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "18",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 34,
      "TGL BOOKING": "11-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NONGSA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RD2",
      "NOMOR": "09",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 35,
      "TGL BOOKING": "13-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RFM",
      "BLOK": "D8",
      "NOMOR": "06",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 36,
      "TGL BOOKING": "13-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "YEYEN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "CRS",
      "BLOK": "EB",
      "NOMOR": "17",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 37,
      "TGL BOOKING": "13-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "LENNY",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RFM",
      "BLOK": "D7",
      "NOMOR": "13",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 38,
      "TGL BOOKING": "13-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "CRM",
      "BLOK": "AJ",
      "NOMOR": "03",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 39,
      "TGL BOOKING": "14-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "19",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "✅",
      "STATUS_SISFORUM": "SISFORUM OKE",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 40,
      "TGL BOOKING": "15-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "MELVA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSL",
      "NOMOR": "01",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 41,
      "TGL BOOKING": "15-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "SONIA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "11",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 42,
      "TGL BOOKING": "17-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "AGENT NANANG",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "OC",
      "NOMOR": "03",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 43,
      "TGL BOOKING": "17-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "KMR",
      "BLOK": "AC",
      "NOMOR": "20",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 44,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "JENNY",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PAR",
      "BLOK": "C5",
      "NOMOR": "05",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 45,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "PROPERTEAM",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RFM",
      "BLOK": "C1",
      "NOMOR": "22",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 46,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "10",
      "KETERANGAN_PROSES": "VALEN",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 47,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "NONGSA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RD2",
      "NOMOR": "08",
      "KETERANGAN_PROSES": "SUHENDRI",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 48,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "PRV",
      "BLOK": "RD2",
      "NOMOR": "14",
      "KETERANGAN_PROSES": "DINDA",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 49,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "IRVAN",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "02",
      "KETERANGAN_PROSES": "VALEN",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 50,
      "TGL BOOKING": "19-12-2026",
      "JANGKA_WAKTU": "",
      "SALES": "DUTA",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "RSN",
      "BLOK": "SSC",
      "NOMOR": "09",
      "KETERANGAN_PROSES": "DUTA",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 51,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 52,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 53,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 54,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 55,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 56,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 57,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 58,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 59,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 60,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 61,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 62,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    },
    {
      "NO": 63,
      "TGL BOOKING": "",
      "JANGKA_WAKTU": "",
      "SALES": "",
      "NAMA_KONSUMEN": "",
      "PERUMAHAN": "",
      "BLOK": "",
      "NOMOR": "",
      "KETERANGAN_PROSES": "",
      "STATUS_BERKAS_AWAL": "",
      "STATUS_SISFORUM": "",
      "KETERANGAN_TAMBAHAN": ""
    }
  ]
};
