// One block per trip, newest first.
// New trip: copy a block to the top, then create assets/trips/<folder>/
// and put photos in it named 1.jpg, 2.jpg, 3.jpg ...
const TRIPS = [
  { folder: "kundalpur", place: "Kundalpur", date: "29 NOV 2026", color: "#138a43",
    mandirs: [] },
  { folder: "badegaon", place: "Badegaon", date: "04 OCT 2026", color: "#cfcfcf",
    mandirs: ["Prakshal: Shri 1008 Bhagwan Parshwanath Atishay Kshetra"] },
  { folder: "gannaur", place: "Gannaur", date: "07 SEP 2026", color: "#ffd500",
    mandirs: ["Guptidham", "Ancient Temple"] },
  { folder: "vehlana-ji", place: "Vehlana Ji", date: "16 AUG 2026", color: "#d71920",
    mandirs: ["Vehalna Digambar Jain Temple Atishaya Kshetra"] },
  { folder: "hansi", place: "Hansi", date: "18 JUL 2026", color: "#1745b5",
    mandirs: ["Shri Digamber Jain Panchayati Mandir"] },
  { folder: "sonipat", place: "Sonipat", date: "14 JUN 2026", color: "#138a43",
    mandirs: ["Shantinath Temple"] },
  { folder: "hastinapur", place: "Hastinapur", date: "09 MAY 2026", color: "#cfcfcf",
    mandirs: ["Digamber Jain Bada Mandir"] },
  { folder: "jalabaad", place: "Jalabaad", date: "05 APR 2026", color: "#ffd500",
    mandirs: ["Shri 1008 Parasnath Digamber Jain Mandir"] },
  { folder: "ranila-ji", place: "Ranila Ji", date: "22 MAR 2026", color: "#d71920",
    mandirs: ["Shri 1008 Bhagwan Adinath Digambar Jain Atishay Kshetra, Ranila"] }
];
