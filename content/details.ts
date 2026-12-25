/**
 * Your own details. Every page reads them from here, so one change is enough.
 *
 * Write each one between quotes, for example  supportHours: "Monday to Saturday, 10 am to 7 pm".
 * While something is `null`, the pages show [TO CONFIRM] in its place, and no button that leads nowhere.
 */
type Details = {
  /** With the country code: "+91 ..." */
  whatsapp: string | null;
  email: string | null;
  supportHours: string | null;
  /** How long a finished video takes, as a full sentence. */
  deliveryTime: string | null;
  /** What can be changed for free after delivery, as a full sentence. */
  freeChanges: string | null;
  /** When money is given back, as a full sentence. */
  refundRule: string | null;
  /** The name of the business and its city, for the legal pages. */
  business: string | null;
  city: string | null;
  /** The law and courts the Terms name. Ask whoever reviews them. */
  law: string | null;
  /** The company that hosts the live website, for the Privacy page. */
  host: string | null;
  /** True once somebody qualified has read Terms, Privacy and Refunds. The draft note then disappears, and Google may show them. */
  legalReviewed: boolean;
};

export const details: Details = {
  whatsapp: null,
  email: null,
  supportHours: null,
  deliveryTime: null,
  freeChanges: null,
  refundRule: null,
  business: null,
  city: null,
  law: null,
  host: null,
  legalReviewed: false,
};

/** The message that is already written when a WhatsApp chat opens. */
export const firstMessage = "Hello Nyota! I have a question about an invitation video.";

/** Opens the chat, with the message in it. Null while there is no number. */
export const whatsappLink = details.whatsapp && `https://wa.me/${details.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(firstMessage)}`;
