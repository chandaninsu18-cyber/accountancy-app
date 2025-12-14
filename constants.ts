import { Question } from './types';

export const GAME_DURATION = 60 * 60; // 60 minutes in seconds

export const QUESTIONS: Question[] = [
  { 
    question: "Assertion (A): Partnership is the result of an agreement between two or more persons to do business and share its profits and losses.<br>Reason (R): Partnership agreement should always be in written form.", 
    options: [
      { text: "Both Assertion (A) and Reason (R) are correct and Reason (R) is the correct explanation of Assertion (A).", correct: false }, 
      { text: "Both Assertion (A) and Reason (R) are correct, but Reason (R) is not the correct explanation of Assertion (A).", correct: false }, 
      { text: "Assertion (A) is correct, but Reason (R) is incorrect.", correct: true }, 
      { text: "Assertion (A) is incorrect, but Reason (R) is correct.", correct: false }
    ], 
    explanation: "Partnership ek agreement hai, yeh baat sahi hai (Assertion A). Lekin agreement 'written' hona zaroori nahi hai, 'oral' (bol kar) bhi ho sakta hai (Reason R galat hai)." 
  },
  { 
    question: "A portion of the uncalled capital reserved by a company to be called only in the event of winding up of the company, is called:", 
    options: [
      { text: "Subscribed but not fully paid up capital", correct: false }, 
      { text: "Unissued capital", correct: false }, 
      { text: "Reserve capital", correct: true }, 
      { text: "Subscribed capital", correct: false }
    ], 
    explanation: "'Reserve Capital' woh special hissa hai jise company sirf 'winding up' (company band hone) ke time par hi mangwa sakti hai." 
  },
  { 
    question: "When applications for more shares of a company are received than the number of shares offered to the public for subscription, it is known as:", 
    options: [
      { text: "Over subscription", correct: true }, 
      { text: "Full subscription", correct: false }, 
      { text: "Subscription at premium", correct: false }, 
      { text: "Under subscription", correct: false }
    ], 
    explanation: "Jab company 100 shares bechna chahti hai lekin log 150 shares ke liye apply kar dete hain, toh use 'Over subscription' kehte hain." 
  },
  { 
    question: "The amount of share capital which a company is authorised to issue by its Memorandum of Association is known as:", 
    options: [
      { text: "Issued Capital", correct: false }, 
      { text: "Reserve Capital", correct: false }, 
      { text: "Nominal Capital/Registered Capital", correct: true }, 
      { text: "Subscribed Capital", correct: false }
    ], 
    explanation: "'Nominal' ya 'Authorised' capital woh maximum amount hai jo company apne poore lifetime mein issue kar sakti hai. Yeh company ke registration ke time par decide hota hai." 
  },
  { 
    question: "In the absence of Partnership Deed, interest on partner's loan is allowed:", 
    options: [
      { text: "At 8% per annum", correct: false }, 
      { text: "At 6% per annum", correct: true }, 
      { text: "No interest is allowed", correct: false }, 
      { text: "At 12% per annum", correct: false }
    ], 
    explanation: "Agar partnership deed nahi hai, toh Indian Partnership Act, 1932 kehta hai ki partner ke diye gaye loan par fixed 6% p.a. ka byaaj dena hi padega. Yeh ek 'charge against profit' hai." 
  },
  { 
    question: "Debentures which can be transferred by way of delivery and the company does not keep any record of the debentureholders are called:", 
    options: [
      { text: "Secured Debentures", correct: false }, 
      { text: "Redeemable Debentures", correct: false }, 
      { text: "Registered Debentures", correct: false }, 
      { text: "Bearer Debentures", correct: true }
    ], 
    explanation: "'Bearer' ka matlab hai \"jiske paas hai, wahi maalik\". In debentures par kisi ka naam nahi likha hota, sirf delivery se transfer ho jaate hain." 
  },
  { 
    question: "At the time of forfeiture of shares, share capital account is debited with:", 
    options: [
      { text: "Uncalled amount on shares", correct: false }, 
      { text: "Paid up amount on shares", correct: false }, 
      { text: "Called up amount on shares", correct: true }, 
      { text: "Unpaid amount on shares", correct: false }
    ], 
    explanation: "Forfeiture matlab cancellation. Company utna hi capital reverse (debit) kar sakti hai jitna usne ab tak maanga tha (Called-up amount)." 
  },
  { 
    question: "Assertion (A): Private assets of a partner can also be used for paying off the firm's debts.<br>Reason (R): Liability of a partner for acts of the firm is limited.", 
    options: [
      { text: "Assertion (A) is incorrect, but Reason (R) is correct.", correct: false }, 
      { text: "Assertion (A) is correct, but Reason (R) is incorrect.", correct: true }, 
      { text: "Both Assertion (A) and Reason (R) are correct, but Reason (R) is not the correct explanation of Assertion (A).", correct: false }, 
      { text: "Both Assertion (A) and Reason (R) are correct and Reason (R) is the correct explanation of Assertion (A).", correct: false }
    ], 
    explanation: "Partnership mein partners ki liability 'unlimited' hoti hai, isliye unke private assets bhi use ho sakte hain (Assertion A sahi hai). Iska matlab Reason R (liability is limited) galat hai." 
  },
  { 
    question: "Sacrificing Ratio is calculated at the time of:", 
    options: [
      { text: "Admission of a new partner", correct: true }, 
      { text: "Retirement of a partner", correct: false }, 
      { text: "Death of a partner", correct: false }, 
      { text: "Dissolution of a firm", correct: false }
    ], 
    explanation: "'Sacrifice' matlab 'tyaag'. Purane partners naye partner ke liye apne profit ka hissa tyaag karte hain. Isliye yeh ratio Admission ke time nikaala jaata hai." 
  },
  { 
    question: "Gaining Ratio is calculated at the time of:", 
    options: [
      { text: "Admission of a new partner", correct: false }, 
      { text: "Retirement of a partner", correct: true }, 
      { text: "Dissolution of a firm", correct: false }, 
      { text: "Both (B) and (C)", correct: false }
    ], 
    explanation: "'Gain' matlab 'fayda'. Jab ek partner chala jaata hai (retire/death), toh baaki partners ko uske hisse ka fayda hota hai. Isliye yeh ratio Retirement/Death ke time nikaala jaata hai." 
  },
  { 
    question: "Which of the following is not dealt through Profit and Loss Appropriation Account?", 
    options: [
      { text: "Interest on Capital", correct: false }, 
      { text: "Interest on Drawings", correct: false }, 
      { text: "Rent paid to partners", correct: true }, 
      { text: "Partner's salary", correct: false }
    ], 
    explanation: "Partner ko diya gaya rent ek 'charge against profit' hai (compulsory expense), P&L Account mein jaata hai, na ki P&L Appropriation A/c mein." 
  },
  { 
    question: "The maximum amount of discount at which forfeited shares can be re-issued is:", 
    options: [
      { text: "10% of the called-up capital", correct: false }, 
      { text: "10% of the paid-up capital", correct: false }, 
      { text: "The amount forfeited on the shares", correct: true }, 
      { text: "The amount not paid on the shares", correct: false }
    ], 
    explanation: "Company utna hi maximum discount de sakti hai jitna paisa usne pehle shareholder se zabt (forfeit) kiya tha." 
  },
  { 
    question: "In the absence of an agreement, partners are entitled to:", 
    options: [
      { text: "Salary", correct: false }, 
      { text: "Commission", correct: false }, 
      { text: "Interest on Loan and Advances", correct: true }, 
      { text: "Interest on Capital", correct: false }
    ], 
    explanation: "Bina agreement ke, sirf partner ke diye gaye loan par 6% p.a. byaaj milta hai. Salary, commission, ya interest on capital nahi milta." 
  },
  { 
    question: "An offer of securities or invitation to subscribe securities to a select group of persons by a company (other than by way of public offer) is known as:", 
    options: [
      { text: "Private placement of shares", correct: true }, 
      { text: "Sweat Equity", correct: false }, 
      { text: "Incorporation cost", correct: false }, 
      { text: "Employee stock option plan", correct: false }
    ], 
    explanation: "Jab company aam public ko nahi, balki kuch chune hue logo/institutions ko shares bechti hai, use 'Private Placement' kehte hain." 
  },
  { 
    question: "Which of the following will result in dissolution of a partnership firm?", 
    options: [
      { text: "Death of a partner.", correct: false }, 
      { text: "Insolvency of a partner.", correct: false }, 
      { text: "When the business of the firm becomes illegal.", correct: true }, 
      { text: "Expiry of the period of partnership.", correct: false }
    ], 
    explanation: "Agar business hi gair-kanooni ho jaaye (jaise plastic ban ho gaya aur aap plastic bags banate the), toh firm ko compulsory band karna padega. Baaki cases mein partnership dissolve hoti hai, firm nahi." 
  },
  { 
    question: "The formula for calculating Gaining Ratio is:", 
    options: [
      { text: "New Ratio - Old Ratio", correct: true }, 
      { text: "Old Ratio - New Ratio", correct: false }, 
      { text: "New Ratio - Sacrificing Ratio", correct: false }, 
      { text: "Old Ratio - Sacrificing Ratio", correct: false }
    ], 
    explanation: "Gain (fayda) tab hota hai jab aapka naya hissa (New Ratio) purane hisse (Old Ratio) se bada ho." 
  },
  { 
    question: "The formula for calculating Sacrificing Ratio is:", 
    options: [
      { text: "New Ratio - Old Ratio", correct: false }, 
      { text: "Old Ratio - New Ratio", correct: true }, 
      { text: "New Ratio - Gaining Ratio", correct: false }, 
      { text: "Old Ratio - Gaining Ratio", correct: false }
    ], 
    explanation: "Sacrifice (tyaag) tab hota hai jab aapka purana hissa (Old Ratio) naye hisse (New Ratio) se bada tha." 
  },
  { 
    question: "Which of the following is not a feature of a Company?", 
    options: [
      { text: "Separate Legal Entity", correct: false }, 
      { text: "Perpetual Succession", correct: false }, 
      { text: "Unlimited Liability", correct: true }, 
      { text: "Common Seal", correct: false }
    ], 
    explanation: "Company ka sabse bada fayda hi 'Limited Liability' hai. 'Unlimited Liability' partnership ka feature hai." 
  },
  { 
    question: "At the time of dissolution of a firm, the balance of General Reserve is transferred to:", 
    options: [
      { text: "Realisation Account", correct: false }, 
      { text: "Partners' Capital Accounts", correct: true }, 
      { text: "Bank Account", correct: false }, 
      { text: "Revaluation Account", correct: false }
    ], 
    explanation: "General Reserve partners ka purana a-bata hua profit hota hai. Firm band hone par, yeh unke capital accounts mein unke profit-sharing ratio mein credit kar diya jaata hai." 
  },
  { 
    question: "'Calls-in-Advance' is shown in the Balance Sheet under:", 
    options: [
      { text: "Current Assets", correct: false }, 
      { text: "Non-Current Assets", correct: false }, 
      { text: "Current Liabilities", correct: true }, 
      { text: "Share Capital", correct: false }
    ], 
    explanation: "Agar koi shareholder time se pehle paisa de de, toh yeh company ke liye ek liability (zimmedari) hai jab tak woh call due nahi ho jaati." 
  },
  { 
    question: "On dissolution of a firm, which account is prepared at the last?", 
    options: [
      { text: "Realisation Account", correct: false }, 
      { text: "Partners' Capital Accounts", correct: false }, 
      { text: "Bank/Cash Account", correct: true }, 
      { text: "Partners' Loan Account", correct: false }
    ], 
    explanation: "Bank/Cash account sabse aakhir mein banta hai aur iska total dono side (Debit/Credit) par equal aana chahiye. Yahi is baat ka saboot hai ki aapka solution sahi hai." 
  },
  { 
    question: "On admission of a new partner, the profit or loss on revaluation of assets is shared by:", 
    options: [
      { text: "Old partners in old ratio", correct: true }, 
      { text: "All partners in new ratio", correct: false }, 
      { text: "Old partners in sacrificing ratio", correct: false }, 
      { text: "Only the new partner", correct: false }
    ], 
    explanation: "Naye partner ke aane se pehle, purane assets ka fayda ya nuksaan sirf purane partners ka haq hai, unke purane ratio mein." 
  },
  { 
    question: "At the time of reconstitution of a partnership firm, Goodwill is adjusted among the partners in:", 
    options: [
      { text: "Old Profit Sharing Ratio", correct: false }, 
      { text: "New Profit Sharing Ratio", correct: false }, 
      { text: "Gaining/Sacrificing Ratio", correct: true }, 
      { text: "Capital Ratio", correct: false }
    ], 
    explanation: "Goodwill ki adjustment hamesha Gaining Partner(s) Dr. To Sacrificing Partner(s) hoti hai taaki tyaag karne waale ko uske hisse ka compensation mil jaaye." 
  },
  { 
    question: "Which of the following is an example of an Intangible Asset?", 
    options: [
      { text: "Land", correct: false }, 
      { text: "Machinery", correct: false }, 
      { text: "Goodwill", correct: true }, 
      { text: "Stock", correct: false }
    ], 
    explanation: "Intangible assets woh hote hain jinhe aap dekh ya chhoo nahi sakte, lekin unki value hoti hai (e.g., brand name, reputation)." 
  },
  { 
    question: "A company cannot issue:", 
    options: [
      { text: "Redeemable Equity Shares", correct: true }, 
      { text: "Redeemable Preference Shares", correct: false }, 
      { text: "Redeemable Debentures", correct: false }, 
      { text: "Fully paid-up Bonus Shares", correct: false }
    ], 
    explanation: "Equity shares company ke maalik hote hain aur permanent capital maane jaate hain. Unhe company apne lifetime mein 'redeem' (wapas khareed) nahi kar sakti (buy-back alag concept hai)." 
  },
  { 
    question: "Which account is debited for allowing interest on partners' capital?", 
    options: [
      { text: "Profit and Loss Account", correct: false }, 
      { text: "Partners' Current Account", correct: false }, 
      { text: "Interest on Capital Account", correct: false }, 
      { text: "Profit and Loss Appropriation Account", correct: true }
    ], 
    explanation: "Interest on capital, salary, etc. 'appropriation of profit' (profit ka batwara) hote hain, isliye P&L Appropriation A/c mein debit hote hain." 
  },
  { 
    question: "As per the provisions of Companies Act, 2013, Securities Premium cannot be utilized for:", 
    options: [
      { text: "Buy back of shares", correct: false }, 
      { text: "Writing off discount on issue of debentures", correct: false }, 
      { text: "Issuing fully paid bonus shares", correct: false }, 
      { text: "Paying dividend to shareholders", correct: true }
    ], 
    explanation: "Securities Premium ek capital profit hai. Iska istemaal sirf capital nature ke kaam (jaise bonus shares, writing off preliminary expenses) ke liye ho sakta hai, revenue nature (jaise dividend) ke liye nahi." 
  },
  { 
    question: "On dissolution of a firm, the balance of 'Provision for Doubtful Debts' is transferred to:", 
    options: [
      { text: "Debit side of Realisation Account", correct: false }, 
      { text: "Credit side of Realisation Account", correct: true }, 
      { text: "Debit side of Partners' Capital Accounts", correct: false }, 
      { text: "Credit side of Partners' Capital Accounts", correct: false }
    ], 
    explanation: "Debtors ko unki gross value par Realisation A/c ke debit mein transfer karte hain. Unse related provision (jo ek liability jaisa hai) ko Realisation A/c ke credit mein transfer karte hain." 
  },
  { 
    question: "As per Schedule III of the Companies Act, 2013, 'Unclaimed Dividend' is shown under the head:", 
    options: [
      { text: "Current Assets", correct: false }, 
      { text: "Non-Current Liabilities", correct: false }, 
      { text: "Current Liabilities", correct: true }, 
      { text: "Reserves and Surplus", correct: false }
    ], 
    explanation: "Woh dividend jo company ne declare kar diya hai par shareholders ne abhi tak claim nahi kiya, woh company ke liye ek current liability (zimmedari) hai." 
  },
  { 
    question: "At the time of dissolution of a firm, Goodwill appearing in the Balance Sheet is transferred to:", 
    options: [
      { text: "Debit of Partners' Capital Accounts", correct: false }, 
      { text: "Debit of Realisation Account", correct: true }, 
      { text: "Credit of Bank Account", correct: false }, 
      { text: "Credit of Realisation Account", correct: false }
    ], 
    explanation: "Goodwill bhi doosre assets ki tarah Realisation Account ke debit side mein transfer hota hai taaki use becha (realise) jaa sake (bhale hi uski value zero ho)." 
  },
  { 
    question: "In the event of dissolution of a partnership firm, the order of payment of losses including deficiencies of capital shall be:", 
    options: [
      { text: "First out of profits, next out of capital, and lastly, by the partners individually.", correct: true }, 
      { text: "First out of capital, next out of profits, and lastly, by the partners individually.", correct: false }, 
      { text: "First by the partners individually, next out of profits, and lastly, out of capital.", correct: false }, 
      { text: "First out of profits, next by partners individually, and lastly, out of capital.", correct: false }
    ], 
    explanation: "Section 48(b) ke anusaar, loss sabse pehle profits se, phir capital se, aur agar phir bhi kami pade toh partners apne ghar se (individually) laayenge." 
  },
  { 
    question: "The outcome of an arithmetic expression or function is called:", 
    options: [
      { text: "Horizontal value", correct: false }, 
      { text: "Derived value", correct: true }, 
      { text: "Basic value", correct: false }, 
      { text: "Vertical value", correct: false }
    ], 
    explanation: "Jab aap koi formula (jaise =A1+B1) use karke value nikaalte hain, toh woh 'derived value' kehlati hai." 
  },
  { 
    question: "Which of the following is not a limitation of Computerised Accounting System?", 
    options: [
      { text: "Faster obsolescence.", correct: false }, 
      { text: "Economy in processing of accounting data.", correct: true }, 
      { text: "Data are prone to hacking.", correct: false }, 
      { text: "Data may be lost due to power interruptions.", correct: false }
    ], 
    explanation: "'Economy' (sasta padna) computerised accounting ka ek fayda (advantage) hai, na ki seema (limitation)." 
  },
  { 
    question: "A ##### error appears when:", 
    options: [
      { text: "A negative date is used.", correct: false }, 
      { text: "Column is not wide enough.", correct: false }, 
      { text: "Negative time is used.", correct: false }, 
      { text: "All of the above", correct: true }
    ], 
    explanation: "Excel mein jab cell mein jagah kam pad jaati hai ya date/time negative hota hai, toh woh '#####' error dikhata hai." 
  },
  { 
    question: "How are ranges identified within Excel?", 
    options: [
      { text: "Using Hashtag", correct: false }, 
      { text: "Using Vector", correct: false }, 
      { text: "Using Comma", correct: true }, 
      { text: "Using Colour", correct: false }
    ], 
    explanation: "Multiple cells ya ranges ko select karne ke liye formula mein comma (,) ka istemaal hota hai." 
  },
  { 
    question: "The interactive link between the user and database oriented software through which the user communicates is known as:", 
    options: [
      { text: "Front end interface", correct: true }, 
      { text: "Back end interface", correct: false }, 
      { text: "Data processing", correct: false }, 
      { text: "Reporting system", correct: false }
    ], 
    explanation: "'Front-end' woh screen ya menu hota hai jise user dekhta aur use karta hai. 'Back-end' woh database hota hai jahaan data store hota hai." 
  },
  { 
    question: "Codes comprising of alphabets or abbreviation are known as:", 
    options: [
      { text: "Sequential codes", correct: false }, 
      { text: "Block codes", correct: false }, 
      { text: "Number codes", correct: false }, 
      { text: "Mnemonic codes", correct: true }
    ], 
    explanation: "'Mnemonic' ka matlab hai \"yaad rakhne mein aasaan\". Jab hum short forms (jaise 'ACC' for Account) use karte hain, toh woh Mnemonic codes kehlaate hain." 
  },
  { 
    question: "Which of the following is not an advantage of Pivot table?", 
    options: [
      { text: "Filtering of data", correct: false }, 
      { text: "User-friendly", correct: false }, 
      { text: "Moving rows to columns and columns to rows", correct: false }, 
      { text: "Cannot summarise large amount of data", correct: true }
    ], 
    explanation: "Pivot table ka sabse bada fayda hi yahi hai ki woh 'large amount of data' ko aasaani se summarise kar sakti hai. Isliye (D) ek disadvantage hai, advantage nahi." 
  },
  { 
    question: "In Excel, the chart tools provide three different options ___, ___, and ___ for formatting.", 
    options: [
      { text: "Layout, Format, DataMaker", correct: false }, 
      { text: "Design, Layout, Format", correct: true }, 
      { text: "Format, Layout, Label", correct: false }, 
      { text: "Design, DataMaker, Layout", correct: false }
    ], 
    explanation: "Excel mein chart select karne par upar ribbon mein yeh teen main tabs aate hain: Design (chart type badalne ke liye), Layout (headings, labels add karne ke liye), aur Format (colors, effects change karne ke liye)." 
  },
  { 
    question: "Which of the following is not the advantage of Computerised Accounting System?", 
    options: [
      { text: "Timely generation of reports in desired format", correct: false }, 
      { text: "Ensures effective control over the system", correct: false }, 
      { text: "Faster obsolescence of technology", correct: true }, 
      { text: "Confidentiality of data is maintained", correct: false }
    ], 
    explanation: "Technology ka jaldi purana ho jaana (obsolescence) ek disadvantage (limitation) hai, advantage nahi." 
  }
];