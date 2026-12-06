// Public, editable DEMO configuration. Never store secrets or customer data here.
export const config = {
  "demo": true,
  "city": {
    "ar": "جدة",
    "en": "Jeddah"
  },
  "whatsapp": "",
  "workers": [
    1,
    2,
    4
  ],
  "hours": [
    2,
    3,
    4,
    6
  ],
  "times": [
    "08:00",
    "10:00",
    "12:00",
    "14:00",
    "16:00",
    "18:00"
  ],
  "areas": [
    {
      "id": "safa",
      "ar": "الصفا",
      "en": "Al Safa"
    },
    {
      "id": "rawda",
      "ar": "الروضة",
      "en": "Al Rawdah"
    },
    {
      "id": "salama",
      "ar": "السلامة",
      "en": "Al Salamah"
    },
    {
      "id": "hamra",
      "ar": "الحمراء",
      "en": "Al Hamra"
    },
    {
      "id": "other",
      "ar": "حي آخر داخل جدة",
      "en": "Other area in Jeddah"
    }
  ],
  "packages": [
    {
      "id": "essential",
      "ar": "لمعة أساسية",
      "en": "Essential",
      "desc": {
        "ar": "تنظيف منزلي اعتيادي",
        "en": "Everyday home cleaning"
      },
      "rate": 30,
      "workers": 1,
      "hours": 3
    },
    {
      "id": "duo",
      "ar": "لمعة ثنائية",
      "en": "Duo",
      "desc": {
        "ar": "عاملتان للمساحات الأكبر",
        "en": "Two cleaners for larger spaces"
      },
      "rate": 28,
      "workers": 2,
      "hours": 3
    },
    {
      "id": "team",
      "ar": "لمعة متكاملة",
      "en": "Team",
      "desc": {
        "ar": "فريق لتنظيف مساحات متعددة",
        "en": "Team cleaning for multiple spaces"
      },
      "rate": 26,
      "workers": 4,
      "hours": 4
    }
  ]
};
