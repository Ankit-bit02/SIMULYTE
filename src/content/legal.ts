export const legal = {
  privacy: {
    title: "Privacy policy",
    sections: [
      ["Summary", "This is a sample policy for the prototype. Forms on this site check your details and return a reference, but no email service is connected and nothing is stored in a database."],
      ["What we will collect", "When the production service launches: your name, work email, organization, country and the message you send, plus account and project data if you sign up."],
      ["How we will use it", "Only to reply to your inquiry, provide the service and improve it. We will not sell personal data or share it for advertising."],
      ["Your rights", "You will be able to ask for a copy of your data, correct it or have it deleted by writing to us."],
    ],
  },
  terms: {
    title: "Terms of service",
    sections: [
      ["Prototype status", "The software and its results are provided for education and preliminary analysis only."],
      ["Engineering responsibility", "Users are responsible for checking all results. Results must not be used as the sole basis for structural design, construction or safety decisions. Designs must be prepared and signed by a qualified engineer."],
      ["No warranty", "The prototype is provided as is, without warranty of any kind."],
    ],
  },
  cookies: {
    title: "Cookie policy",
    sections: [
      ["Current use", "This site sets no tracking or advertising cookies."],
      ["Future use", "If we add analytics or sign-in, this page will list each cookie, its purpose and how long it lasts, and ask for consent where required."],
    ],
  },
} as const;

export type LegalKey = keyof typeof legal;