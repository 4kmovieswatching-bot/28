// Food Finder categories, facility types and emergency numbers. Add verified restaurants to `restaurants`.
export const foodCategories = [
  {
    "id": "gujarati",
    "title": {
      "gu": "ગુજરાતી થાળી",
      "en": "Gujarati thali"
    },
    "query": "Gujarati thali restaurant",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "jain",
    "title": {
      "gu": "જૈન ફૂડ",
      "en": "Jain food"
    },
    "query": "Jain food restaurant",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "swaminarayan",
    "title": {
      "gu": "સ્વામિનારાયણ ફૂડ",
      "en": "Swaminarayan food"
    },
    "query": "Swaminarayan pure vegetarian restaurant",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "street",
    "title": {
      "gu": "સ્ટ્રીટ ફૂડ",
      "en": "Street food"
    },
    "query": "street food",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "highway",
    "title": {
      "gu": "હાઇવે ફૂડ સ્ટોપ",
      "en": "Highway food stops"
    },
    "query": "highway dhaba restaurant",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "cafe",
    "title": {
      "gu": "કેફે / ફેમિલી રેસ્ટોરન્ટ",
      "en": "Cafés / family restaurants"
    },
    "query": "family restaurant cafe",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "breakfast",
    "title": {
      "gu": "નાસ્તો / બ્રેકફાસ્ટ",
      "en": "Breakfast"
    },
    "query": "breakfast restaurant",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "sweets",
    "title": {
      "gu": "મીઠાઈ અને ફરસાણ",
      "en": "Sweets and farsan"
    },
    "query": "sweet shop farsan",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "kathiyawadi",
    "title": {
      "gu": "કાઠિયાવાડી ફૂડ",
      "en": "Kathiyawadi food"
    },
    "query": "Kathiyawadi restaurant",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "pureveg",
    "title": {
      "gu": "શુદ્ધ શાકાહારી રેસ્ટોરન્ટ",
      "en": "Pure vegetarian restaurants"
    },
    "query": "Pure vegetarian restaurant",
    "group": "gujarati",
    "img": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "nonveg",
    "title": {
      "gu": "નોન-વેજ રેસ્ટોરન્ટ",
      "en": "Non-vegetarian restaurants"
    },
    "query": "Non vegetarian restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "multicuisine",
    "title": {
      "gu": "મલ્ટી-ક્વિઝિન રેસ્ટોરન્ટ",
      "en": "Multi-cuisine restaurants"
    },
    "query": "Multi cuisine restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "southindian",
    "title": {
      "gu": "સાઉથ ઇન્ડિયન",
      "en": "South Indian restaurants"
    },
    "query": "South Indian dosa idli restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "northindian",
    "title": {
      "gu": "નોર્થ ઇન્ડિયન",
      "en": "North Indian restaurants"
    },
    "query": "North Indian restaurant",
    "group": "global",
    "img": null
  },
  {
    "id": "punjabi",
    "title": {
      "gu": "પંજાબી ફૂડ",
      "en": "Punjabi food"
    },
    "query": "Punjabi food restaurant",
    "group": "global",
    "img": null
  },
  {
    "id": "rajasthani",
    "title": {
      "gu": "રાજસ્થાની ફૂડ",
      "en": "Rajasthani food"
    },
    "query": "Rajasthani dal baati restaurant",
    "group": "global",
    "img": null
  },
  {
    "id": "chinese",
    "title": {
      "gu": "ચાઇનીઝ અને ઇન્ડો-ચાઇનીઝ",
      "en": "Chinese and Indo-Chinese food"
    },
    "query": "Chinese Indo Chinese restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "pizza",
    "title": {
      "gu": "પિઝા અને ફાસ્ટ ફૂડ",
      "en": "Pizza and fast food"
    },
    "query": "Pizza and fast food",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "bakery",
    "title": {
      "gu": "બેકરી અને ડેઝર્ટ",
      "en": "Bakery and desserts"
    },
    "query": "Bakery cake and desserts",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "icecream",
    "title": {
      "gu": "આઇસક્રીમ અને જ્યુસ",
      "en": "Ice cream and juice shops"
    },
    "query": "Ice cream falooda and fresh juice shop",
    "group": "quick",
    "img": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "latenight",
    "title": {
      "gu": "લેટ નાઇટ ફૂડ",
      "en": "Late night food"
    },
    "query": "Late night street food",
    "group": "quick",
    "img": null
  },
  {
    "id": "seafood",
    "title": {
      "gu": "સી-ફૂડ રેસ્ટોરન્ટ",
      "en": "Seafood restaurants"
    },
    "query": "Seafood restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "regional",
    "title": {
      "gu": "અન્ય પ્રાદેશિક ભોજન",
      "en": "Other regional Indian food"
    },
    "query": "Regional Indian restaurant",
    "group": "global",
    "img": null
  },
  {
    "id": "foodcourt",
    "title": {
      "gu": "ફૂડ કોર્ટ",
      "en": "Food courts"
    },
    "query": "Mall food court",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=75"
  },
  {
    "id": "delivery",
    "title": {
      "gu": "ફૂડ ડિલિવરી અને ટેકઅવે",
      "en": "Food delivery and takeaway"
    },
    "query": "Food takeaway and delivery restaurant",
    "group": "global",
    "img": "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=400&q=75"
  }
];


export const facilityTypes = [
  {
    "id": "parking",
    "title": {
      "gu": "પાર્કિંગ",
      "en": "Parking"
    },
    "query": "parking"
  },
  {
    "id": "toilet",
    "title": {
      "gu": "પબ્લિક ટોઇલેટ",
      "en": "Public toilet"
    },
    "query": "public toilet"
  },
  {
    "id": "petrol",
    "title": {
      "gu": "પેટ્રોલ પંપ",
      "en": "Petrol pump"
    },
    "query": "petrol pump"
  },
  {
    "id": "hospital",
    "title": {
      "gu": "હોસ્પિટલ",
      "en": "Hospital"
    },
    "query": "hospital"
  },
  {
    "id": "atm",
    "title": {
      "gu": "ATM",
      "en": "ATM"
    },
    "query": "ATM"
  },
  {
    "id": "pharmacy",
    "title": {
      "gu": "મેડિકલ સ્ટોર",
      "en": "Pharmacy"
    },
    "query": "medical store pharmacy"
  },
  {
    "id": "police",
    "title": {
      "gu": "પોલીસ સ્ટેશન",
      "en": "Police station"
    },
    "query": "police station"
  }
];

export const emergencyNumbers = [
  {
    "number": "112",
    "label": {
      "gu": "સર્વ-સામાન્ય ઇમરજન્સી",
      "en": "All-in-one emergency"
    }
  },
  {
    "number": "100",
    "label": {
      "gu": "પોલીસ",
      "en": "Police"
    }
  },
  {
    "number": "102",
    "label": {
      "gu": "એમ્બ્યુલન્સ (ઇન્ક્રેડિબલ ઇન્ડિયા)",
      "en": "Ambulance (Incredible India)"
    }
  },
  {
    "number": "108",
    "label": {
      "gu": "આપત્તિ વ્યવસ્થાપન (ઇન્ક્રેડિબલ ઇન્ડિયા)",
      "en": "Disaster management (Incredible India)"
    }
  },
  {
    "number": "101",
    "label": {
      "gu": "ફાયર બ્રિગેડ",
      "en": "Fire brigade"
    }
  },
  {
    "number": "1363",
    "label": {
      "gu": "ટૂરિસ્ટ હેલ્પલાઇન (મિનિસ્ટ્રી ઑફ ટૂરિઝમ)",
      "en": "Tourist helpline (Ministry of Tourism)"
    }
  },
  {
    "number": "1091",
    "label": {
      "gu": "મહિલા સહાય (સંકટમાં મહિલા)",
      "en": "Women in distress"
    }
  },
  {
    "number": "181",
    "label": {
      "gu": "અભયમ મહિલા હેલ્પલાઇન (ગુજરાત)",
      "en": "Abhayam women helpline (Gujarat)"
    }
  },
  {
    "number": "1098",
    "label": {
      "gu": "ચાઇલ્ડ હેલ્પલાઇન",
      "en": "Child helpline"
    }
  },
  {
    "number": "1033",
    "label": {
      "gu": "નેશનલ હાઇવે હેલ્પલાઇન (NHAI)",
      "en": "National Highway helpline (NHAI)"
    }
  }
];

export const restaurants = [];
