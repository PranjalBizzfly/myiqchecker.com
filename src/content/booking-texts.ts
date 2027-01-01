/** Every text of the Book a Call page and popup. {names} are filled in; <tags> become links or buttons. */
export const BOOKING_TEXTS = {
  forms: {
    booking: {
      stepsLabel: "Booking steps",
      stepTime: "Pick a time",
      stepDetails: "Your details",
      stepDone: "Done",
      team: "Sales team",
      callName: "Product demo",
      intro: "Tell us who you want to assess. We'll show you how {brand} works and answer your questions.",
      minutes: {
        one: "{count} minute",
        other: "{count} minutes"
      },
      minutesShort: "{count} min",
      online: "Online meeting",
      linkByEmail: "Link sent by email",
      length: "Length",
      zone: "Your time zone",
      available: "Times available",
      selected: "Selected",
      clock: "Time format",
      clock12: "12h",
      clock24: "24h",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      next: "Next",
      noneToday: "No times are left today. Please choose another day.",
      noTimes: "No times are available right now. Please email {email}.",
      zoneSearch: "Search country, code (IN, US), city or +5:30",
      nothingFound: "Nothing found. Try another spelling.",
      linkToYou: "We'll send the meeting link to your email.",
      businessTime: "{time} in {place}",
      changeTime: "Change date or time",
      how: "How do you want to meet?",
      atTime: "At my chosen time",
      meetNow: "Meet now",
      meetNowOff: "Not available right now — pick a time instead.",
      optional: "Optional",
      name: "Full name",
      email: "Work email",
      company: "Company name",
      size: "Team size",
      phone: "Phone / WhatsApp",
      role: "Your role",
      purpose: "What would you like to discuss?",
      website: "Website",
      notes: "Anything else?",
      guests: "Invite colleagues (up to {count})",
      choose: "Choose one",
      justMe: "Just me",
      add: "Add",
      removeGuest: "Remove {email}",
      consent: "I agree that {brand} may contact me about this request. See the <link>privacy policy</link>.",
      back: "Back",
      submit: "Submit",
      submitting: "Submitting…",
      fixCount: {
        one: "Please fix {count} field marked in red.",
        other: "Please fix {count} fields marked in red."
      },
      doneTitle: "Your request is submitted",
      doneNote: "We'll confirm the time and send the meeting link to {email}.",
      what: "What",
      when: "When",
      who: "Who",
      about: "About",
      link: "Meeting link",
      linkLater: "We'll email you the link once the time is confirmed.",
      failedTitle: "We couldn't submit your request.",
      failedBody: "Your details are saved. <retry>Try again</retry> or email <mail/>.",
      topics: {
        demo: "Product demo",
        pricing: "Organization pricing",
        candidates: "Candidate assessment",
        team: "Team assessment",
        api: "API and integrations",
        partnership: "Partnership",
        other: "Other"
      },
      errors: {
        nameRequired: "Enter your full name.",
        emailRequired: "Enter your work email.",
        emailInvalid: "Enter a valid email, like name@company.com.",
        emailTemporary: "Use a permanent email address, not a temporary inbox.",
        companyRequired: "Enter your company name.",
        plainText: "Use up to 80 letters, numbers and simple punctuation, without links.",
        sizeRequired: "Choose your team size.",
        phoneRequired: "Enter your phone number.",
        phoneInvalid: "Enter a valid phone number for {country}.",
        purposeRequired: "Choose a topic.",
        websiteInvalid: "Enter a valid website, like example.com.",
        notesLinks: "Remove links and HTML from this text.",
        notesLong: "Use up to {count} characters.",
        guestInvalid: "Enter a valid email for your colleague.",
        guestOwn: "This is your own email. Enter a colleague's email.",
        guestTwice: "This colleague is already on the list.",
        guestMax: "You can invite up to {count} colleagues.",
        guestLong: "These emails are too long together. Remove one.",
        consentRequired: "Tick this box so that we can contact you.",
        timeGone: "That time is no longer available. Please choose another one.",
        nameChars: "Use letters only. Numbers and symbols are not allowed.",
        emailAt: "Add the @ sign, like name@company.com.",
        emailDomain: "Complete the part after @, like company.com.",
        emailSpace: "Remove the spaces from the email."
      }
    },
    demo: {
      book: "Book a Demo",
      close: "Close",
      needsJs: "The booking calendar needs JavaScript. You can also email {email} to arrange a demo.",
      emailPlaceholder: "name@company.com",
      useSuggestion: "Use {email}",
      previousMonth: "Previous month",
      nextMonth: "Next month"
    },
    timeZone: {
      other: "Other",
      buttonLabel: "Country / Time Zone: {zone}",
      searchLabel: "Search time zones by country, code, city, zone or UTC offset",
      listLabel: "Time zones"
    },
    countryCode: {
      label: "Country code: {country} +{dial}",
      notChosen: "Country code: not chosen",
      searchLabel: "Search countries by name or code",
      searchPlaceholder: "Search country or code",
      listLabel: "Countries"
    }
  },
  validation: {
    name: {
      length: "Your name should be 2 to 60 characters.",
      fake: "Please enter your real name."
    },
    company: {
      length: "Company name should be 2 to 100 characters.",
      chars: "Company name contains characters that are not allowed.",
      links: "Please remove links from company name.",
      noLetter: "Company name needs at least one letter.",
      repeatedChars: "Company name has too many repeated characters."
    },
    phone: {
      lengthCountryExact: "Numbers in {country} have {min} digits. You entered {count}.",
      lengthCountryRange: "Numbers in {country} have {min} to {max} digits. You entered {count}.",
      fake: "Please enter a real phone number."
    }
  }
};
