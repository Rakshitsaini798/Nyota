import type { LanguageCode } from "./languages";
import type { OccasionSlug } from "./occasions";

/**
 * Three lines to start from in "A personal note", for each occasion and language. At most 90 letters.
 *
 * TO CONFIRM: the Hindi and Marathi lines need a native reader's check. Until a language is marked
 * as checked below, Create says so under its suggestions.
 */
export const notesChecked: Record<LanguageCode, boolean> = { en: true, hi: false, mr: false };

export const notes: Record<OccasionSlug, Record<LanguageCode, [string, string, string]>> = {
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
  birthdays: {
    en: ["Cake, games and lots of laughter. Do come!", "Your company is the best present.", "Come on time, the cake will not wait."],
    hi: ["केक, खेल और ढेर सारी मस्ती। ज़रूर आइए!", "आपका साथ ही सबसे प्यारा तोहफ़ा है।", "आइए, मिलकर जन्मदिन मनाएँ।"],
    mr: ["केक, खेळ आणि खूप धमाल. नक्की या!", "तुमची सोबत हीच सर्वात सुंदर भेट.", "चला, एकत्र वाढदिवस साजरा करूया."],
  },
  parties: {
    en: ["Good food, good music, good company.", "Bring your best smile and your dancing shoes.", "Come as you are. We just want you there."],
    hi: ["अच्छा खाना, अच्छा संगीत और आपका साथ।", "आइए, मिलकर शाम को यादगार बनाएँ।", "आप आएँगे तो रौनक बढ़ेगी।"],
    mr: ["चविष्ट जेवण, सुरेल संगीत आणि तुमची सोबत.", "चला, ही संध्याकाळ अविस्मरणीय करूया.", "तुमच्या येण्याने रंगत वाढेल."],
  },
  housewarmings: {
    en: ["Come and bless our new home.", "The chai is on. Come and see the new place.", "A home is only full with you in it."],
    hi: ["हमारे नए घर को अपना आशीर्वाद दें।", "चाय तैयार है, नया घर देखने आइए।", "आपके आने से हमारा घर सजेगा।"],
    mr: ["आमच्या नव्या घराला आपले आशीर्वाद द्या.", "चहा तयार आहे, नवं घर पाहायला या.", "आपल्या पावलांनी आमचं घर उजळेल."],
  },
  anniversaries: {
    en: ["Come and share the memories with us.", "Your blessings have come this far with us.", "Still laughing, still dancing. Join us."],
    hi: ["आइए, यादें फिर से ताज़ा करें।", "आपका आशीर्वाद हमेशा साथ रहा है।", "आपके साथ यह दिन और भी ख़ास होगा।"],
    mr: ["चला, आठवणींना उजाळा देऊया.", "आपले आशीर्वाद कायम सोबत आहेत.", "आपल्या सोबत हा दिवस आणखी खास होईल."],
  },
};
