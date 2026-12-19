import { site } from "@/config/site";

const contact = `${site.company}, ${site.address}. Email ${site.email}, phone ${site.phone}.`;

export const legal = {
  privacy: {
    title: "Privacy policy",
    sections: [
      ["Who we are", `${site.name} is developed and operated by ${site.company}, registered in Nepal. We are responsible for the personal information described in this policy. Contact: ${contact}`],
      ["What we collect", "When you contact us or request a demo: your name, work email, organization, country and your message. When you use the service: your account details, the models, results and reports you create, billing details for paid plans, and technical logs such as IP address, browser type and the time of each request."],
      ["How we use it", "To reply to your inquiries, provide and secure the service, process payments, send service notices, and improve the software. We send product news only if you subscribe, and every message has an unsubscribe link. We do not sell personal information or use it for advertising."],
      ["Your models and results", "Models, results and reports belong to you. We access them only to provide the service, to resolve a support request you raise, or where the law requires it."],
      ["Who we share it with", "Service providers who host the website and service, process payments or deliver email, each bound to use the information only on our instructions. We disclose information to authorities only where Nepalese law requires it."],
      ["How long we keep it", "Inquiries for up to two years. Account data and projects for as long as your account is active, and up to 90 days after you close it, unless the law requires us to keep records such as invoices for longer."],
      ["Security", "Data is encrypted in transit, access is limited to staff who need it, and project data is backed up regularly. No system is perfectly secure; tell us at once if you suspect a problem with your account."],
      ["Your rights", "You can ask for a copy of your personal information, ask us to correct or delete it, or object to how we use it, in line with the Individual Privacy Act, 2075 (2018). Write to us at the address above and we will reply within 30 days."],
      ["Changes", "We will post any change to this policy on this page with a new date, and tell account holders by email about significant changes."],
    ],
  },
  terms: {
    title: "Terms of service",
    sections: [
      ["Agreement", `These terms form an agreement between you and ${site.company} for the use of ${site.name}, its website and its desktop edition. By creating an account or using the software you accept them. If you use ${site.name} for an organization, you accept them on its behalf.`],
      ["Licence", `We grant you a non-exclusive, non-transferable licence to use ${site.name} for the plan you choose, for the period you have paid for. You may not copy, resell, reverse engineer or share access to the software except as your plan allows.`],
      ["Accounts", "Keep your sign-in details private and make sure the information on your account is accurate. You are responsible for activity under your account. Team plans are licensed per named user."],
      ["Fees and payment", "Paid plans are billed monthly or yearly in advance, in Nepalese rupees plus VAT, unless agreed otherwise. Plans renew automatically until cancelled. Fees already paid are not refunded, except where the law requires it."],
      ["Engineering responsibility", `${site.name} implements NBC 105:2020, IS 456:2000, IS 13920:2016 and IS 800:2007 as documented, but it is a tool to assist qualified engineers. You are responsible for the input, for checking the results, and for every design decision. Designs, drawings and calculations must be reviewed and signed by a qualified engineer before they are used for construction.`],
      ["Your content", "You keep all rights in the models, results and reports you create. You grant us only the rights needed to store, process and display them to provide the service."],
      ["Acceptable use", "Do not use the service to break the law, to interfere with its operation or security, or to access other users' data."],
      ["Warranty and liability", `We work to keep ${site.name} accurate and available, and we test every release against our verification suite. Beyond that, the software is provided as is. To the extent the law allows, ${site.company} is not liable for indirect or consequential loss, and our total liability is limited to the fees you paid in the twelve months before the claim.`],
      ["Ending the agreement", "You can cancel at any time; your plan stays active until the end of the paid period. We may suspend accounts that breach these terms. After cancellation you have 90 days to export your projects."],
      ["Governing law", "These terms are governed by the laws of Nepal, and disputes are subject to the courts of Nepal."],
      ["Contact", contact],
    ],
  },
  cookies: {
    title: "Cookie policy",
    sections: [
      ["What cookies are", "Cookies are small files a website stores in your browser. Similar technologies, such as local storage, work in the same way."],
      ["Cookies we use", `${site.name} uses only cookies and local storage that the site and service need to work: to keep you signed in, to protect forms against abuse, and to remember settings such as units and display preferences.`],
      ["What we do not use", "We do not use advertising or cross-site tracking cookies, and we do not let third parties place them on our site."],
      ["Managing cookies", "You can block or delete cookies in your browser settings. If you block the essential ones, signing in and some features will not work."],
      ["Changes and contact", `If we start using any other cookie, we will list it here, with its purpose and how long it lasts, and ask for your consent where required. Questions: ${site.email}.`],
    ],
  },
} as const;

export type LegalKey = keyof typeof legal;
