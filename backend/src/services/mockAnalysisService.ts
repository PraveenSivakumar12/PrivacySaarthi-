import {
  PolicyAnalysisResult,
  PolicyRiskItem,
  SupportedLanguageCode,
} from '../types/policy';

interface LocalizedBoilerplate {
  demoPrefix: string;
  notMentioned: string;
  unclear: string;
  noDataMentioned: string;
  noUsageMentioned: string;
  noSharingMentioned: string;
  noAdvantages: string;
  noDisadvantages: string;
}

const LOCALIZED_STRINGS: Record<SupportedLanguageCode, LocalizedBoilerplate> = {
  en: {
    demoPrefix: '[Demo Fallback Analysis] ',
    notMentioned: 'Not mentioned in the provided document.',
    unclear: 'Mentioned vaguely; specific conditions are unclear in the provided text.',
    noDataMentioned: 'No specific personal data types were explicitly listed in the provided text.',
    noUsageMentioned: 'No specific data usage purposes were explicitly listed in the provided text.',
    noSharingMentioned: 'Third-party sharing practices are not explicitly detailed in the provided text.',
    noAdvantages: 'No strong user-favorable privacy guarantees were explicitly identified in the text.',
    noDisadvantages: 'No major explicit disadvantages were detected, though missing details should be reviewed.',
  },
  ta: {
    demoPrefix: '[டெமோ மாதிரி பகுப்பாய்வு] ',
    notMentioned: 'வழங்கப்பட்ட ஆவணத்தில் இது குறிப்பிடப்படவில்லை.',
    unclear: 'தெளிவற்ற முறையில் குறிப்பிடப்பட்டுள்ளது; துல்லியமான விவரங்கள் இல்லை.',
    noDataMentioned: 'குறிப்பிட்ட தனிப்பட்ட தரவு வகைகள் ஆவணத்தில் தெளிவாக பட்டியலிடப்படவில்லை.',
    noUsageMentioned: 'தரவு பயன்பாட்டு நோக்கங்கள் தெளிவாக குறிப்பிடப்படவில்லை.',
    noSharingMentioned: 'மூன்றாம் தரப்பினருடன் தரவு பகிர்வு பற்றி தெளிவாக குறிப்பிடப்படவில்லை.',
    noAdvantages: 'பயனருக்கு சாதகமான தெளிவான தனியுரிமை உத்தரவாதங்கள் ஆவணத்தில் காணப்படவில்லை.',
    noDisadvantages: 'பெரிய பாதகங்கள் நேரடியாக தெரியவில்லை, ஆனால் விடுபட்ட தகவல்களை கவனிக்கவும்.',
  },
  hi: {
    demoPrefix: '[डेमो फ़ॉलबैक विश्लेषण] ',
    notMentioned: 'दिए गए दस्तावेज़ में इसका उल्लेख नहीं किया गया है।',
    unclear: 'अस्पष्ट रूप से उल्लेख किया गया है; सटीक शर्तें स्पष्ट नहीं हैं।',
    noDataMentioned: 'दिए गए पाठ में किसी विशिष्ट व्यक्तिगत डेटा का स्पष्ट उल्लेख नहीं है।',
    noUsageMentioned: 'डेटा उपयोग के विशिष्ट उद्देश्यों का स्पष्ट उल्लेख नहीं है।',
    noSharingMentioned: 'तृतीय-पक्ष डेटा साझाकरण के बारे में स्पष्ट जानकारी नहीं दी गई है।',
    noAdvantages: 'दस्तावेज़ में उपयोगकर्ता के अनुकूल कोई मजबूत गोपनीयता गारंटी स्पष्ट रूप से नहीं मिली।',
    noDisadvantages: 'कोई बड़ा स्पष्ट नुकसान नहीं दिखा, लेकिन अधूरी जानकारी की जांच करें।',
  },
  te: {
    demoPrefix: '[డెమో ఫాల్‌బ్యాక్ విశ్లేషణ] ',
    notMentioned: 'అందించిన పత్రంలో ఇది పేర్కొనబడలేదు.',
    unclear: 'అస్పష్టంగా పేర్కొనబడింది; ఖచ్చితమైన నిబంధనలు స్పష్టంగా లేవు.',
    noDataMentioned: 'అందించిన పాఠ్యంలో నిర్దిష్ట వ్యక్తిగత డేటా రకాలు స్పష్టంగా జాబితా చేయబడలేదు.',
    noUsageMentioned: 'డేటా వినియోగ ఉద్దేశాలు స్పష్టంగా పేర్కొనబడలేదు.',
    noSharingMentioned: 'మూడవ పక్షాలతో డేటా భాగస్వామ్యం గురించి స్పష్టంగా వివరించబడలేదు.',
    noAdvantages: 'వినియోగదారుకు అనుకూలమైన బలమైన గోప్యతా హామీలు స్పష్టంగా కనిపించలేదు.',
    noDisadvantages: 'పెద్ద ప్రతికూలతలు స్పష్టంగా లేవు, కానీ పేర్కొనని వివరాలను పరిశీలించండి.',
  },
  ml: {
    demoPrefix: '[ഡെമോ ഫോൾബാക്ക് വിശകലനം] ',
    notMentioned: 'നൽകിയ രേഖയിൽ ഇത് പരാമർശിച്ചിട്ടില്ല.',
    unclear: 'അവ്യക്തമായി പരാമർശിച്ചിരിക്കുന്നു; കൃത്യമായ വ്യവസ്ഥകൾ വ്യക്തമല്ല.',
    noDataMentioned: 'നൽകിയ രേഖയിൽ പ്രത്യേക വ്യക്തിഗത വിവരങ്ങൾ വ്യക്തമായി പട്ടികപ്പെടുത്തിയിട്ടില്ല.',
    noUsageMentioned: 'വിവരങ്ങൾ ഉപയോഗിക്കുന്നതിനുള്ള കൃത്യമായ കാരണങ്ങൾ രേഖയിൽ വ്യക്തമല്ല.',
    noSharingMentioned: 'മൂന്നാം കക്ഷികളുമായി വിവരങ്ങൾ പങ്കിടുന്നത് വ്യക്തമായി വിവരിച്ചിട്ടില്ല.',
    noAdvantages: 'ഉപയോക്താവിന് അനുകൂലമായ ശക്തമായ സ്വകാര്യതാ ഉറപ്പുകൾ രേഖയിൽ വ്യക്തമായി കണ്ടില്ല.',
    noDisadvantages: 'വലിയ ദോഷങ്ങൾ നേരിട്ട് കാണുന്നില്ല, എന്നാൽ വ്യക്തമാക്കാത്ത കാര്യങ്ങൾ ശ്രദ്ധിക്കുക.',
  },
  kn: {
    demoPrefix: '[ಡೆಮೊ ಫಾಲ್‌ಬ್ಯಾಕ್ ವಿಶ್ಲೇಷಣೆ] ',
    notMentioned: 'ನೀಡಿದ ದಾಖಲೆಯಲ್ಲಿ ಇದನ್ನು ಉಲ್ಲೇಖಿಸಲಾಗಿಲ್ಲ.',
    unclear: 'ಅಸ್ಪಷ್ಟವಾಗಿ ಉಲ್ಲೇಖಿಸಲಾಗಿದೆ; ನಿಖರವಾದ ಷರತ್ತುಗಳು ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ.',
    noDataMentioned: 'ನೀಡಿದ ಪಠ್ಯದಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ವೈಯಕ್ತಿಕ ಡೇಟಾ ಪ್ರಕಾರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿಲ್ಲ.',
    noUsageMentioned: 'ಡೇಟಾ ಬಳಕೆಯ ಉದ್ದೇಶಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಉಲ್ಲೇಖಿಸಲಾಗಿಲ್ಲ.',
    noSharingMentioned: 'ಮೂರನೇ ವ್ಯಕ್ತಿಗಳೊಂದಿಗೆ ಡೇಟಾ ಹಂಚಿಕೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಲಾಗಿಲ್ಲ.',
    noAdvantages: 'ಬಳಕೆದಾರರಿಗೆ ಅನುಕೂಲಕರವಾದ ಬಲವಾದ ಗೌಪ್ಯತಾ ಭರವಸೆಗಳು ಪಠ್ಯದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ.',
    noDisadvantages: 'ದೊಡ್ಡ ಅನಾನುಕೂಲಗಳು ನೇರವಾಗಿ ಕಂಡುಬಂದಿಲ್ಲ, ಆದರೆ ಉಲ್ಲೇಖಿಸದ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
  },
};

function hasAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((rx) => rx.test(text));
}

export function generateMockAnalysis(
  policyText: string,
  language: SupportedLanguageCode
): PolicyAnalysisResult {
  const lower = policyText.toLowerCase();
  const l = LOCALIZED_STRINGS[language];

  const collectsName = hasAny(lower, [/\bfull name\b/, /\bname\b/]);
  const collectsEmail = hasAny(lower, [/\bemail\b/, /\be-mail\b/]);
  const collectsPhone = hasAny(lower, [/\bphone\b/, /\bmobile\b/, /\bcontact number\b/]);
  const collectsLocation = hasAny(lower, [/\blocation\b/, /\bgps\b/, /\bgeolocation\b/, /\bip address\b/]);
  const collectsContacts = hasAny(lower, [/\bcontacts?\b/, /\baddress book\b/]);
  const collectsPayment = hasAny(lower, [/\bpayment\b/, /\bcredit card\b/, /\bdebit card\b/, /\bbilling\b/, /\bupi\b/]);
  const collectsDevice = hasAny(lower, [/\bdevice\b/, /\bcookies\b/, /\busage data\b/, /\bbrowsing\b/, /\btelemetry\b/]);

  const dataCollected: string[] = [];
  if (collectsName) dataCollected.push('Name / profile identity information');
  if (collectsEmail) dataCollected.push('Email address');
  if (collectsPhone) dataCollected.push('Phone / mobile number');
  if (collectsLocation) dataCollected.push('Location data (GPS, approximate location, or IP-based location)');
  if (collectsContacts) dataCollected.push('Contacts / address book information');
  if (collectsPayment) dataCollected.push('Payment and billing details');
  if (collectsDevice) dataCollected.push('Device identifiers, cookies, or app usage activity');
  if (dataCollected.length === 0) {
    dataCollected.push(l.noDataMentioned);
  }

  const dataUsage: string[] = [];
  if (hasAny(lower, [/\bprovide\b/, /\bservice\b/, /\baccount\b/, /\bdeliver\b/])) {
    dataUsage.push('To create your account and deliver core app features');
  }
  if (hasAny(lower, [/\badvertis\w*\b/, /\bmarketing\b/, /\bpromot\w*\b/, /\bpersonalized ads\b/])) {
    dataUsage.push('To show personalized advertisements or promotional offers');
  }
  if (hasAny(lower, [/\banalytic\w*\b/, /\bimprov\w*\b/, /\bperformance\b/])) {
    dataUsage.push('To analyze usage trends and improve product performance');
  }
  if (hasAny(lower, [/\bsecurity\b/, /\bfraud\b/, /\blegal\b/, /\bcompl\w*\b/])) {
    dataUsage.push('To prevent fraud, maintain security, and meet legal obligations');
  }
  if (dataUsage.length === 0) {
    dataUsage.push(l.noUsageMentioned);
  }

  const sharesWithAds = hasAny(lower, [/\badvertising partners\b/, /\bad partners\b/, /\bmarketing partners\b/, /\bdata brokers\b/]);
  const sharesWithThirdParties = hasAny(lower, [/\bthird[- ]part\w*\b/, /\bpartners\b/, /\baffiliates\b/, /\bservice providers\b/]);
  const sellsData = hasAny(lower, [/\bsell\b.*\bdata\b/, /\bsale of personal\b/, /\bmonetize\b/]);

  const thirdPartySharing: string[] = [];
  if (sharesWithAds) {
    thirdPartySharing.push('Shares personal or activity data with advertising and marketing partners.');
  }
  if (sharesWithThirdParties && !sharesWithAds) {
    thirdPartySharing.push('Shares data with third-party service providers, affiliates, or business partners.');
  }
  if (sellsData) {
    thirdPartySharing.push('Mentions selling or commercializing user data.');
  }
  if (hasAny(lower, [/\blaw enforcement\b/, /\bgovernment\b/, /\blegal request\b/, /\bcourt order\b/])) {
    thirdPartySharing.push('May disclose data to government authorities or law enforcement when legally required.');
  }
  if (thirdPartySharing.length === 0) {
    thirdPartySharing.push(l.noSharingMentioned);
  }

  const hasFreeTrial = hasAny(lower, [/\bfree trial\b/, /\btrial period\b/]);
  const hasAutoRenewal = hasAny(lower, [/\bauto[- ]?renew\w*\b/, /\bautomatically renew\w*\b/, /\bautomatically convert\w*\b/]);
  const hasRecurring = hasAny(lower, [/\brecurring\b/, /\bmonthly\b/, /\bannual\b/, /\bsubscription\b/, /\bbilling cycle\b/]);
  const hasCancelInfo = hasAny(lower, [/\bcancel\w*\b/, /\bopt[- ]?out\b/, /\bterminate\b/]);
  const hasExtraFees = hasAny(lower, [/\bfee\b/, /\bfees\b/, /\btax\b/, /\bnon[- ]refundable\b/, /\bprice change\b/, /\bcharge\b/]);
  const hasRetention = hasAny(lower, [/\bretain\b/, /\bretention\b/, /\bstore.*for\b/, /\bdelete\b/]);

  const subscriptionDetails = {
    autoRenewal: hasAutoRenewal
      ? hasFreeTrial
        ? 'The policy states that a free trial automatically converts into a paid subscription and renews automatically unless cancelled beforehand.'
        : 'The policy includes automatic renewal terms that continue charging unless you cancel before the renewal date.'
      : hasFreeTrial
      ? 'A free trial is mentioned, but automatic renewal terms are not clearly confirmed.'
      : l.notMentioned,
    recurringPayments: hasRecurring
      ? 'Recurring subscription charges (such as monthly or periodic billing) are mentioned in the document.'
      : l.notMentioned,
    cancellationPolicy: hasCancelInfo
      ? 'Cancellation is mentioned—check the exact notice window (e.g., 24 hours or days before renewal) and whether you must cancel through app store or account settings.'
      : l.notMentioned,
    additionalFees: hasExtraFees
      ? 'The document mentions fees, taxes, non-refundable charges, or possible price changes. Review billing terms carefully.'
      : l.notMentioned,
  };

  const risks: PolicyRiskItem[] = [];

  if (sharesWithAds || sellsData) {
    risks.push({
      title: 'Third-Party Advertising Data Sharing',
      description: 'Your personal or behavioral data may be shared with advertising partners for targeted ads.',
      riskLevel: 'High',
    });
  } else if (sharesWithThirdParties) {
    risks.push({
      title: 'Third-Party Data Sharing',
      description: 'Data may be shared with external service providers or affiliates; verify which partners receive it.',
      riskLevel: 'Medium',
    });
  } else {
    risks.push({
      title: 'Third-Party Sharing Disclosure',
      description: 'The provided text does not clearly specify whether data is shared with third parties.',
      riskLevel: 'Not Mentioned',
    });
  }

  if (hasAutoRenewal || (hasFreeTrial && hasRecurring)) {
    risks.push({
      title: 'Automatic Subscription Renewal & Charges',
      description: 'You can be charged automatically after a free trial or at the end of each billing cycle if you forget to cancel.',
      riskLevel: 'High',
    });
  }

  if (collectsLocation) {
    risks.push({
      title: 'Location Tracking',
      description: 'The document indicates collection of location information, which can reveal your movements and habits.',
      riskLevel: 'Medium',
    });
  }

  if (collectsContacts) {
    risks.push({
      title: 'Contacts Access',
      description: 'Accessing your contacts exposes information about people you know, not just yourself.',
      riskLevel: 'High',
    });
  } else {
    risks.push({
      title: 'Contacts / Address Book Access',
      description: 'Access to your contacts is not mentioned in the provided document.',
      riskLevel: 'Not Mentioned',
    });
  }

  if (!hasRetention) {
    risks.push({
      title: 'Data Retention Duration',
      description: 'The policy does not clearly state how long your personal data is kept after you stop using the app.',
      riskLevel: 'Not Mentioned',
    });
  } else {
    risks.push({
      title: 'Data Retention Terms',
      description: 'Data retention is mentioned; verify whether data is deleted promptly after account closure.',
      riskLevel: 'Low',
    });
  }

  const advantages: string[] = [];
  if (hasCancelInfo) advantages.push('Provides information about how users can cancel their subscription.');
  if (hasRetention) advantages.push('Includes statements regarding data retention or deletion.');
  if (hasAny(lower, [/\bencrypt\w*\b/, /\bsecurity measures\b/, /\bprotect\b/])) {
    advantages.push('Mentions security measures to protect stored user data.');
  }
  if (hasAny(lower, [/\bopt[- ]?out\b/, /\bconsent\b/, /\bwithdraw\b/])) {
    advantages.push('Mentions user consent or opt-out controls for certain data uses.');
  }
  if (advantages.length === 0) advantages.push(l.noAdvantages);

  const disadvantages: string[] = [];
  if (sharesWithAds) disadvantages.push('Shares user information with advertising partners.');
  if (hasAutoRenewal) disadvantages.push('Includes automatic renewal that can lead to unexpected recurring charges.');
  if (collectsLocation) disadvantages.push('Collects location data which increases tracking exposure.');
  if (hasAny(lower, [/\bnon[- ]refundable\b/, /\bno refund\b/])) {
    disadvantages.push('Payments may be non-refundable once charged.');
  }
  if (disadvantages.length === 0) disadvantages.push(l.noDisadvantages);

  const missingInformation: string[] = [];
  if (!collectsContacts) missingInformation.push('Whether the app accesses device contacts, camera, or microphone.');
  if (!hasRetention) missingInformation.push('Exact data retention duration and deletion timeline.');
  if (!hasCancelInfo) missingInformation.push('Clear step-by-step cancellation and refund instructions.');
  if (!hasAny(lower, [/\bchildren\b/, /\bminor\b/, /\bage\b/])) {
    missingInformation.push('Age restrictions or children’s privacy protections.');
  }

  const recommendations: string[] = [
    'Review the exact permissions requested by the app on your device before granting access.',
  ];
  if (hasAutoRenewal || hasFreeTrial) {
    recommendations.push('Set a calendar reminder before the free trial or billing cycle ends if you do not want to be charged.');
  }
  if (sharesWithAds || collectsLocation) {
    recommendations.push('Disable personalized ads and restrict location permission to "Only while using the app" if possible.');
  }
  recommendations.push('Use the AI Chat Assistant on this page to ask specific questions about clauses you are unsure about.');

  return {
    applicationOverview: `${l.demoPrefix}Based on the provided text (${policyText.length.toLocaleString()} characters), this document outlines how the service collects user information, manages permissions, and handles terms or billing. Configure an AI_API_KEY in the backend .env file for full multilingual LLM analysis.`,
    dataCollected,
    dataUsage,
    thirdPartySharing,
    subscriptionDetails,
    risks,
    advantages,
    disadvantages,
    recommendations,
    missingInformation,
    overallAssessment: `${l.demoPrefix}This document ${
      hasAutoRenewal || sharesWithAds
        ? 'contains notable privacy and billing commitments (such as auto-renewal or advertising sharing) that you should review carefully before accepting.'
        : 'has limited or partially specified privacy details; verify any missing clauses before accepting.'
    }`,
  };
}

export function generateMockChatAnswer(
  question: string,
  policyText: string,
  language: SupportedLanguageCode
): string {
  const q = question.toLowerCase();
  const lower = policyText.toLowerCase();
  const l = LOCALIZED_STRINGS[language];

  if (hasAny(q, [/\blocation\b/, /\bgps\b/, /\btrack\b/])) {
    if (hasAny(lower, [/\blocation\b/, /\bgps\b/, /\bgeolocation\b/])) {
      return `${l.demoPrefix}Yes, the provided document mentions collecting location data. Check your device settings to limit location access if you prefer not to share it continuously.`;
    }
    return `${l.demoPrefix}The provided document does not explicitly mention collecting GPS or location data. However, absence of mention does not guarantee it is not collected.`;
  }

  if (hasAny(q, [/\bcontact\b/, /\baddress book\b/, /\bphonebook\b/])) {
    if (hasAny(lower, [/\bcontacts?\b/, /\baddress book\b/])) {
      return `${l.demoPrefix}Yes, the document mentions access to contacts or address book data.`;
    }
    return `${l.demoPrefix}The provided document does not mention accessing your contacts. There is not enough information in this text to confirm whether contact access is requested.`;
  }

  if (hasAny(q, [/\bmoney\b/, /\bdeduct\b/, /\bcharge\b/, /\bauto\b/, /\bpayment\b/, /\bsubscription\b/, /\btrial\b/])) {
    if (hasAny(lower, [/\bauto[- ]?renew\w*\b/, /\brecurring\b/, /\bfree trial\b/, /\bmonthly\b/])) {
      return `${l.demoPrefix}Yes. The policy mentions recurring subscription billing and/or automatic renewal (including free trials converting to paid plans) unless you cancel before the renewal deadline.`;
    }
    return `${l.demoPrefix}The provided document does not clearly state automatic payment deductions or subscription renewal terms.`;
  }

  if (hasAny(q, [/\bcancel\b/, /\bstop\b/, /\brefund\b/, /\bunsubscribe\b/])) {
    if (hasAny(lower, [/\bcancel\w*\b/, /\bterminate\b/, /\brefund\b/])) {
      return `${l.demoPrefix}The document mentions cancellation terms. Be sure to cancel before the renewal window closes (often at least 24 hours before the next billing cycle) via your account or app store settings.`;
    }
    return `${l.demoPrefix}The provided document does not provide clear cancellation instructions.`;
  }

  if (hasAny(q, [/\bshare\b/, /\bthird[- ]?party\b/, /\badvertis\b/, /\bsell\b/])) {
    if (hasAny(lower, [/\badvertising partners\b/, /\bthird[- ]part\w*\b/, /\bpartners\b/])) {
      return `${l.demoPrefix}Yes, the document states that data may be shared with third parties (such as advertising partners or service providers).`;
    }
    return `${l.demoPrefix}The provided document does not clearly mention sharing your data with third parties.`;
  }

  if (hasAny(q, [/\bsafe\b/, /\baccept\b/, /\btrust\b/, /\brisk\b/])) {
    const warnings: string[] = [];
    if (hasAny(lower, [/\badvertising partners\b/, /\bsell\b/])) warnings.push('advertising data sharing');
    if (hasAny(lower, [/\bauto[- ]?renew\w*\b/, /\brecurring\b/])) warnings.push('automatic subscription renewal');
    if (hasAny(lower, [/\blocation\b/])) warnings.push('location tracking');

    if (warnings.length > 0) {
      return `${l.demoPrefix}Be cautious before accepting: the document includes ${warnings.join(', ')}. Review whether you are comfortable with those terms and set reminders for any trial deadlines.`;
    }
    return `${l.demoPrefix}No obvious high-risk clauses were detected in the demo scan, but several details may still be missing or unclear. Always check app permissions before accepting.`;
  }

  return `${l.demoPrefix}Based on the provided document, please review the specific analysis cards for data collection, third-party sharing, and subscription terms. For full AI-powered Q&A in ${language.toUpperCase()}, configure AI_API_KEY in backend/.env.`;
}
