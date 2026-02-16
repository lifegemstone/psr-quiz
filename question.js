const questions = [

  {
    id: 1,
    section: "General & Definitions",
    text: "Which of the following is the numbering format for a rule in the Public Service Rules?",
    options: {
      A: "Two digits for the section, four for the rule",
      B: "Six digits: first two for Chapter, next two for Section, and last two for Rule Number",
      C: "Six digits: first two for Section, next two for Chapter, and last two for Rule Number",
      D: "Randomly assigned six-digit numbers"
    },
    answer: "B",
    explain: "PSR rules follow a six-digit numbering system: Chapter (2 digits), Section (2 digits), Rule (2 digits)."
  },

  {
    id: 2,
    section: "General & Definitions",
    text: 'According to Rule 010103, "Junior Officer" refers to a pensionable officer on which grade level?',
    options: {
      A: "GL 01 – 04",
      B: "GL 06 and below",
      C: "GL 07 and below",
      D: "GL 10 and below"
    },
    answer: "B",
    explain: "A Junior Officer is defined as a pensionable officer on GL 06 and below."
  },

  {
    id: 3,
    section: "General & Definitions",
    text: "How often are the Public Service Rules reviewed to update their provisions?",
    options: {
      A: "Every year",
      B: "Every two years",
      C: "Every five years",
      D: "Every ten years"
    },
    answer: "C",
    explain: "The Public Service Rules are reviewed every five years."
  },

  {
    id: 4,
    section: "General & Definitions",
    text: "Who is authorized to keep up-to-date records of every officer under their control using Form Gen 60?",
    options: {
      A: "The President",
      B: "Permanent Secretaries/Heads of Extra-Ministerial Offices",
      C: "The Minister of Finance",
      D: "The Director of Human Resources"
    },
    answer: "B",
    explain: "Permanent Secretaries and Heads of Extra-Ministerial Offices are responsible for maintaining Form Gen 60 records."
  },

  {
    id: 5,
    section: "Appointments & Promotions",
    text: "Appointments to posts graded GL 12 – 17 are made by which body?",
    options: {
      A: "The Head of Civil Service",
      B: "The Federal Civil Service Commission",
      C: "The Office of the President",
      D: "The Ministry of Interior"
    },
    answer: "B",
    explain: "The Federal Civil Service Commission is responsible for appointments on GL 12–17."
  },

  {
    id: 6,
    section: "Appointments & Promotions",
    text: "What is the minimum number of years an officer on GL 07–14 must spend in a post before being considered for promotion?",
    options: {
      A: "2 years",
      B: "3 years",
      C: "4 years",
      D: "5 years"
    },
    answer: "B",
    explain: "An officer must spend a minimum of 3 years before being eligible for promotion."
  },

  {
    id: 7,
    section: "Appointments & Promotions",
    text: "Seniority in any department is determined by what?",
    options: {
      A: "The officer's age",
      B: "The entry date/assumption of duty as reflected in the register",
      C: "The date of the promotion letter",
      D: "Educational qualifications"
    },
    answer: "B",
    explain: "Seniority is determined by entry date or assumption of duty."
  },

  {
    id: 8,
    section: "Appointments & Promotions",
    text: "Can a serving officer under disciplinary action be considered for promotion?",
    options: {
      A: "Yes, if the offense is minor",
      B: "No",
      C: "Yes, with the approval of the Minister",
      D: "Only if they have spent more than 5 years in the post"
    },
    answer: "B",
    explain: "Officers under disciplinary action are not eligible for promotion."
  },

  {
    id: 9,
    section: "Appointments & Promotions",
    text: "Which form is used for the Staff Record that must be sent to the Central Staff Records Office?",
    options: {
      A: "Form Gen 75",
      B: "Form Gen 60",
      C: "APER Form",
      D: "Form Gen 10"
    },
    answer: "B",
    explain: "Form Gen 60 is used for official staff records."
  },

  {
    id: 10,
    section: "Discipline & Misconduct",
    text: 'What is defined as a "specific act of wrong-doing or an improper behavior which is inimical to the image of the service"?',
    options: {
      A: "General inefficiency",
      B: "Misconduct",
      C: "Negligence",
      D: "Poor Performance"
    },
    answer: "B",
    explain: "Misconduct is defined as improper behavior damaging to the service."
  },

  {
    id: 11,
    section: "Discipline & Misconduct",
    text: 'Which of the following is considered an act of "Serious Misconduct"?',
    options: {
      A: "General inefficiency",
      B: "Membership of secret societies",
      C: "Arriving 5 minutes late to work",
      D: "Forgetting to sign a document"
    },
    answer: "B",
    explain: "Membership of secret societies is classified as serious misconduct."
  },

  {
    id: 12,
    section: "Discipline & Misconduct",
    text: "If an officer is convicted on a criminal charge, what action can the Commission take?",
    options: {
      A: "Nothing, until the officer appeals",
      B: "Dismiss the officer or impose a lesser penalty without further disciplinary procedure",
      C: "Promote the officer",
      D: "Give the officer a 2-year leave of absence"
    },
    answer: "B",
    explain: "Conviction allows dismissal or lesser penalty without further procedure."
  },

  {
    id: 13,
    section: "Discipline & Misconduct",
    text: "Is an officer in serious financial embarrassment eligible for promotion?",
    options: {
      A: "Yes, to help them pay off debts",
      B: "No",
      C: "Only if they are GL 06 and below",
      D: "Only with the written consent of the creditor"
    },
    answer: "B",
    explain: "Serious financial embarrassment disqualifies promotion."
  },

  {
    id: 14,
    section: "Discipline & Misconduct",
    text: "Unauthorized disclosure of official information is a violation of which Act?",
    options: {
      A: "The Pension Reform Act",
      B: "The Official Secrets Act",
      C: "The Labour Act",
      D: "The Constitution"
    },
    answer: "B",
    explain: "The Official Secrets Act governs unauthorized disclosure."
  },

  {
    id: 15,
    section: "Leave & Benefits",
    text: "What is the annual leave entitlement for an officer on GL 07 and above?",
    options: {
      A: "14 calendar days",
      B: "21 calendar days",
      C: "30 calendar days",
      D: "45 calendar days"
    },
    answer: "C",
    explain: "GL 07 and above are entitled to 30 calendar days annual leave."
  },

  {
    id: 16,
    section: "Leave & Benefits",
    text: "How long is the maternity leave granted to female officers?",
    options: {
      A: "12 weeks",
      B: "16 weeks",
      C: "6 months",
      D: "4 months"
    },
    answer: "B",
    explain: "Maternity leave is 16 weeks."
  },

  {
    id: 17,
    section: "Leave & Benefits",
    text: "A nursing mother is entitled to how many hours off-duty every day for six months?",
    options: {
      A: "1 hour",
      B: "2 hours",
      C: "3 hours",
      D: "30 minutes"
    },
    answer: "B",
    explain: "Nursing mothers receive 2 hours off-duty daily."
  },

  {
    id: 18,
    section: "Leave & Benefits",
    text: "What is the qualifying period for an officer to be eligible for Annual Leave within a leave-earning service year?",
    options: {
      A: "Not less than 3 months after the previous leave",
      B: "Not less than 6 months after the previous leave",
      C: "1 year",
      D: "2 years"
    },
    answer: "B",
    explain: "An officer must complete at least 6 months after previous leave."
  },

  {
    id: 19,
    section: "Foreign Service & Parastatals",
    text: "What is the compulsory retirement age for all grades in the Foreign Service?",
    options: {
      A: "55 years",
      B: "60 years",
      C: "65 years",
      D: "70 years"
    },
    answer: "B",
    explain: "Retirement age in the Foreign Service is 60 years."
  },

  {
    id: 20,
    section: "Foreign Service & Parastatals",
    text: "In Federal Government Parastatals, who has the authority to approve promotions?",
    options: {
      A: "The Head of Civil Service",
      B: "The Board/Council of the Parastatal",
      C: "The Federal Civil Service Commission",
      D: "The Minister of Finance"
    },
    answer: "B",
    explain: "Promotion approval in parastatals rests with the Board/Council."
  }

];
