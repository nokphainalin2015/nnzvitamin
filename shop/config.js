// ===== ຕັ້ງຄ່າຮ້ານ nnz · ແກ້ສະເພາະຂໍ້ຄວາມໃນເຄື່ອງໝາຍ " " =====
window.NNZ_CONFIG = {
  // ເບີ WhatsApp ຮັບອໍເດີ: ຕົວເລກລ້ວນ ມີລະຫັດປະເທດ 856 ນຳໜ້າ ບໍ່ມີ 0 ແລະ ບໍ່ມີຍະຫວ່າງ
  // ຕົວຢ່າງຮູບແບບ: "8562012345678"  (ປ່ອຍວ່າງ = ລູກຄ້າຈະເລືອກເອງວ່າສົ່ງຫາໃຜ)
  // 29/12/2026 ເບີຫຼັກ 020 5426 5554 (8562054265554) WhatsApp ກວດສອບ ໃຊ້ບໍ່ໄດ້ຊົ່ວຄາວ · ໃຊ້ໄດ້ແລ້ວ: ໃສ່ຄືນບ່ອນ whatsapp ແລະ ຍ້າຍ 8562028954936 ໄປ whatsapp2
  whatsapp: "8562028954936",

  // ເບີ WhatsApp ທີສອງ (ສະແດງໃນໜ້າຕິດຕໍ່)
  whatsapp2: "",

  // ເບີທີ່ສະແດງໃຫ້ລູກຄ້າເຫັນ
  whatsappShow: "020 2895 4936",
  whatsappShow2: "",

  // ຮູບ QR ຮັບເງິນ (OnePay) ແລະ ຊື່ບັນຊີທີ່ສະແດງໃນ QR · ປ່ອຍວ່າງ = ບໍ່ສະແດງ QR
  payQr: "images/pay-qr.jpg",
  payName: "ນ ໄພນາລິນ (NNZ ວິຕາມິນນຳເຂົ້າ)",

  address: "ບ້ານຫ້ວຍຫົງ ຮ່ອມ 22/9 ເມືອງຈັນທະບູລີ ນະຄອນຫຼວງວຽງຈັນ",

  // ສິນຄ້າຂາຍດີ ລຽງອັນດັບ 1 ລົງໄປ · ສິນຄ້າໝົດສະຕັອກຈະບໍ່ສະແດງໃນສ່ວນນີ້ເອງ · r1167 Swisse Grape Seed+ ເອົາອອກ 21/11 (ຂາດສະຕັອກ) (ໃສ່ id ຖັນ A ຂອງ Sheet) · ຂໍ້ມູນຈາກສະຖິຕິ Pancake 21/11/2026
  bestSellers: ["r1113","r633","r1479","r1334","r1435","r1218","r1477","r594","r1420","r1302"],

  // ສິນຄ້າເດັ່ນ ປ້າຍເທິງສຸດຂອງໜ້າຫຼັກ (id ຖັນ A) · ໝົດສະຕັອກແລ້ວ ປ້າຍເຊື່ອງເອງ · ເອົາອອກ: ປ່ຽນເປັນ featured: null,
  featured: {
    id: "r1167",
    tag: "🔥 ສິນຄ້າມາໃໝ່ · ມາແຮງ ຂາຍດີ",
    line: "ຫາຊື້ຍາກ · ມີຈຳນວນຈຳກັດ",
    exp: "7/2029",
    note: "ສິນຄ້າມີຈຳນວນຈຳກັດ ຂໍອະນຸຍາດແບ່ງຂາຍ ບໍ່ຂາຍຂວດໃຫຍ່ · ລ໋ອດໃໝ່ ໝົດອາຍຸ 7/2029"
  },

  // ຂໍ້ຄວາມສີແດງໃນໜ້າສິນຄ້າ (id ຖັນ A) ເຊັ່ນ ວັນໝົດອາຍຸຂອງລ໋ອດ
  notes: {
    "r633": "ລ໋ອດນີ້ໝົດອາຍຸ 10/2027"
  },

  // ແຖວທີ່ບໍ່ໃຫ້ສະແດງໃນແອັບ (id ຖັນ A) · r1478 Elevit ແບ່ງແຜງ ຍ້າຍໄປເປັນຕົວເລືອກແຍກແຜງໃນ r1479 ແລ້ວ
  // r1619 = ໂປຣ L55 iRiS Lip 1 ແຖມ 1 ໝົດແລ້ວ ເອົາອອກ (ເຈົ້າຂອງສັ່ງ 28/12) · r241 = L11 ກັບມາຂາຍປົກກະຕິ
  // r9 Elevit Morning Sickness SS350 (Exp 1/27) · r164 Alula Gold 2 (ໝົດ 2/12/26) · r576 Natalis N510 (12/26) = ໝົດອາຍຸ ເຊວໝົດແລ້ວ (ເຈົ້າຂອງສັ່ງ 27/12)
  // r49 Berocca 15 S388 · r786 Euky Bearub N370 · r1265 OC Kids Spray N223 · r1574 Bioisland DHA Sale = ເຊວໝົດແລ້ວ (ເຈົ້າຂອງສັ່ງ 27/12)
  hideIds: ["r49","r786","r1265","r1574","r9","r164","r576","r1619","r1478","r541","r1126","r1508","r1474","r1298",
    "r150","r151","r153","r93","r187","r188","r1355","r355","r494","r281","r87","r527","r94","r488","r489","r1130","r1122","r1109","r229","r1495","r148"], // ແຖວແບ່ງເກົ່າ ລວມເຂົ້າຂວດໃຫຍ່ແລ້ວ (r1495 Centrum Women B73→r1496, r1109 Youtheory B327→r277, r1130 Thompson Ginkgo B314→N314, r488 Neosporin S468→N468, r1355 KL Krill B162→N162, Elevit x2, Menevit, Tums, Carusos K2+D3, NTBT HSN Extra) + ເລີກຂາຍ/ປິດ (Natures Care Kids Milk Calcium r148 ໝົດ ປິດ 24/11, NTBT Zinc 100 N695, Tums Assorted Fruit 170, Neosporin ຫຼອດໃຫຍ່ B468, Natrol Gummies 10mg 200, NTBT Mag Glycinate N764, Versace Shower Gel A143, Whizkids Omega-3 N766, ກ່ອງໃສ່ວິຕາມິນ NNZ box C5, Lacues Firming N626, Twinings 3, L'il Critters Immune C, Kronolife, TheVASE)

  // Google Analytics: ນັບຄົນເຂົ້າແອັບ (ລະຫັດ G-xxxx ຈາກ analytics.google.com) · ປ່ອຍວ່າງ = ບໍ່ນັບ
  gaId: "G-ZBEC23CJ66",

  // ລາຄາໂປຣມີກຳນົດວັນ: ຕອນນີ້ຕັ້ງຢູ່ໜ້າແອັດມິນ (ຖັນ promo_ ໃນ Sheet) · ບ່ອນນີ້ໃຊ້ສຳຮອງເທົ່ານັ້ນ
  timedPromos: [],

  // ຊຸດໂປຣພິເສດ (id ຖັນ A) · noCode = ບໍ່ໃຊ້ຮ່ວມໂຄດສ່ວນຫຼຸດ · transferOnly = ໂອນກ່ອນ ບໍ່ມີປາຍທາງ · max = ຈຳນວນຊຸດ · ໝົດແລ້ວ: ປ່ຽນ in_stock ໃນ Sheet ເປັນ no
  specials: {
    "r1619": { label:"1 ແຖມ 1", noCode:true, transferOnly:true, max:30, note:"ມີພຽງ 30 ຊຸດ · ຄ່າສິນຄ້າໂອນກ່ອນເທົ່ານັ້ນ · ຄ່າຝາກຂົນສົ່ງຈ່າຍປາຍທາງ · ບໍ່ໃຊ້ຮ່ວມກັບໂຄດສ່ວນຫຼຸດ" } // L55 iRiS Lip
  },

  // ຄ່າສົ່ງໄຣເດີ ທຸກບ່ອນໃນເມືອງ ນະຄອນຫຼວງວຽງຈັນ (ກີບ) · ຝາກຂົນສົ່ງ ລູກຄ້າຈ່າຍເອງປາຍທາງ
  riderFee: 20000,

  // ລິ້ງແຜນທີ່ Google Maps ຂອງໜ້າຮ້ານ
  mapUrl: "https://maps.app.goo.gl/jinvwqsavLcDU51bA",

  // ລິ້ງ Google Sheet ທີ່ "ເຜີຍແຜ່ເປັນ CSV" (ເບິ່ງຄູ່ມື ຂັ້ນ 3) · ປ່ອຍວ່າງ = ໃຊ້ໄຟລ໌ products.csv ໃນໂຟນເດີນີ້
  sheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTbmuHipwfnenuKapbiU2JdywWGnZ5_M7pRYDmJP13xl6Z7ISSon6NLpb_iFnE6Nwrc6jZ9DN1NWZ2g/pub?output=csv",

  // true = ສະແດງແຖບສີເຫຼືອງ "ແອັບຕົວຢ່າງ" · ປ່ຽນເປັນ false ເມື່ອສິນຄ້າ ລາຄາ ແລະ ເບີເປັນຂອງຈິງແລ້ວ
  sampleMode: false,

  // ໂຄດສ່ວນຫຼຸດ ລອງສັ່ງທາງແອັບ · ປ່ຽນຕົວເລກ ຫຼື ວັນໝົດເຂດໄດ້ · ປິດໂຄດ: ປ່ຽນ active ເປັນ false
  promo: {
    active: false,         // ປິດໄວ້ກ່ອນ (ເຈົ້າຂອງສັ່ງ 2/1/2027) · ເປີດຄືນ: true ແລະ ປ່ຽນວັນ until
    code: "NNZAPP",        // ໂຄດທີ່ລູກຄ້າພິມ (ບໍ່ສົນຕົວພິມໃຫຍ່-ນ້ອຍ)
    off: 20000,            // ຫຼຸດ (ກີບ)
    min: 300000,           // ຍອດສິນຄ້າຂັ້ນຕ່ຳ (ກີບ)
    until: "2026-12-31",   // ໃຊ້ໄດ້ຮອດວັນນີ້
    note: "1 ເບີໂທ ໃຊ້ໄດ້ 1 ຄັ້ງ"
  }
};
