import type { LanguageCode } from "./languages";
import type { OccasionSlug } from "./occasions";

/**
 * Three lines to start from in "A personal note", for each event and language, and for several events in one video. At most 90 letters.
 *
 * TO CONFIRM: the Hindi and Marathi lines need a native reader's check. Until a language is marked
 * as checked below, Create says so under its suggestions.
 */
export const notesChecked: Record<LanguageCode, boolean> = { en: true, hi: false, mr: false };

export const notes: Record<OccasionSlug | "all", Record<LanguageCode, [string, string, string]>> = {
  weddings: {
    en: ["Your blessings mean the most to us.", "Come for the rituals, stay for the dancing.", "It would not be the same without you."],
    hi: ["आपका आशीर्वाद ही हमारा उपहार है।", "आप सपरिवार सादर आमंत्रित हैं।", "आपके बिना यह खुशी अधूरी है।"],
    mr: ["आपले आशीर्वाद हीच आमची भेट.", "आपण सहकुटुंब अवश्य यावे.", "आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल."],
  },
  engagements: {
    en: ["Come and celebrate our yes with us.", "Your blessings mean the most to us.", "Be there as our story begins."],
    hi: ["हमारे नए सफ़र की शुरुआत में शामिल हों।", "आपका आशीर्वाद ही हमारा उपहार है।", "आपके आने से हमारी खुशी दुगुनी होगी।"],
    mr: ["आमच्या नव्या प्रवासाच्या सुरुवातीला नक्की या.", "आपले आशीर्वाद हीच आमची भेट.", "आपल्या येण्याने आमचा आनंद वाढेल."],
  },
  haldi: {
    en: ["Come in yellow, and stay for the laughter.", "A little turmeric, and a lot of love.", "Your blessings mean the most to us."],
    hi: ["पीले रंग में सजकर आइए।", "हल्दी, फूल और ढेर सारा प्यार।", "आपका आशीर्वाद ही हमारा उपहार है।"],
    mr: ["पिवळ्या रंगात सजून या.", "हळद, फुले आणि खूप सारे प्रेम.", "आपले आशीर्वाद हीच आमची भेट."],
  },
  receptions: {
    en: ["Good food, good music, and all of you.", "Come and share the evening with us.", "Your blessings mean the most to us."],
    hi: ["आइए, इस शाम को मिलकर यादगार बनाएँ।", "आप आएँगे तो रौनक बढ़ेगी।", "आपका आशीर्वाद ही हमारा उपहार है।"],
    mr: ["चला, ही संध्याकाळ अविस्मरणीय करूया.", "तुमच्या येण्याने रंगत वाढेल.", "आपले आशीर्वाद हीच आमची भेट."],
  },
  all: {
    en: ["Come to one, or come to them all.", "Every one of these days needs you in it.", "Your blessings mean the most to us."],
    hi: ["हर रस्म आपके साथ और भी ख़ास होगी।", "आप सपरिवार सादर आमंत्रित हैं।", "आपका आशीर्वाद ही हमारा उपहार है।"],
    mr: ["प्रत्येक सोहळा आपल्या सोबत आणखी खास होईल.", "आपण सहकुटुंब अवश्य यावे.", "आपले आशीर्वाद हीच आमची भेट."],
  },
};
