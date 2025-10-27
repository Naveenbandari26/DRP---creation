import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Common
      common: {
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add',
        search: 'Search',
        filter: 'Filter',
        export: 'Export',
        import: 'Import',
        loading: 'Loading...',
        error: 'An error occurred',
        success: 'Success',
        confirm: 'Confirm',
        close: 'Close',
        submit: 'Submit',
        back: 'Back',
        next: 'Next',
        previous: 'Previous',
        finish: 'Finish',
      },
      // Navigation
      nav: {
        dashboard: 'Dashboard',
        projects: 'Projects',
        templates: 'Templates',
        settings: 'Settings',
        help: 'Help',
        logout: 'Logout',
        admin: 'Admin',
        reviewer: 'Reviewer',
        notifications: 'Notifications',
      },
      // Dashboard
      dashboard: {
        title: 'Dashboard',
        welcome: 'Welcome back',
        stats: {
          started: 'Started DPRs',
          completed: 'Completed',
          avgTime: 'Avg. Completion Time',
          acceptanceRate: 'Acceptance Rate',
          languageUsage: 'Language Usage',
        },
        recentProjects: 'Recent Projects',
        quickActions: 'Quick Actions',
        startDpr: 'Start New DPR',
        importUdyam: 'Import from Udyam',
        browseTemplates: 'Browse Templates',
      },
      // Projects
      projects: {
        title: 'Projects',
        new: 'New Project',
        status: {
          draft: 'Draft',
          inReview: 'In Review',
          submitted: 'Submitted',
          approved: 'Approved',
          revisionsRequested: 'Revisions Requested',
        },
        scheme: 'Scheme',
        type: {
          individual: 'Individual',
          cluster: 'Cluster',
        },
        sections: {
          introduction: 'Introduction',
          promoter: 'Promoter Profile',
          market: 'Market Analysis',
          technology: 'Technology & Machinery',
          financials: 'Financial Projections',
          risk: 'Risk Assessment',
          esg: 'ESG Considerations',
          annexures: 'Annexures',
        },
      },
      // Schemes
      schemes: {
        msecdp: 'MSE-CDP',
        sfurti: 'SFURTI',
        pmegp: 'PMEGP',
        nabard: 'NABARD',
        sidbi: 'SIDBI',
        standard: 'Standard MSME Business Plan',
      },
      // Admin
      admin: {
        title: 'Admin Console',
        templates: 'Template Management',
        rules: 'Validation Rules',
        glossary: 'Glossary',
        featureFlags: 'Feature Flags',
        users: 'User Management',
        auditLogs: 'Audit Logs',
        integrations: 'Integrations',
        system: 'System Settings',
      },
      // Settings
      settings: {
        title: 'Settings',
        profile: 'Profile',
        language: 'Language',
        voice: 'Voice Settings',
        notifications: 'Notifications',
        privacy: 'Privacy',
        selectLanguage: 'Select Language',
        english: 'English',
        telugu: 'Telugu',
      },
    },
  },
  te: {
    translation: {
      // Common - Telugu translations
      common: {
        save: 'సేవ్ చేయండి',
        cancel: 'రద్దు చేయండి',
        delete: 'తొలగించు',
        edit: 'సవరించు',
        add: 'జోడించు',
        search: 'వెతుకు',
        filter: 'ఫిల్టర్',
        export: 'ఎగుమతి',
        import: 'దిగుమతి',
        loading: 'లోడ్ అవుతోంది...',
        error: 'లోపం సంభవించింది',
        success: 'విజయవంతం',
        confirm: 'నిర్ధారించు',
        close: 'మూసివేయి',
        submit: 'సమర్పించు',
        back: 'వెనుకకు',
        next: 'తరువాత',
        previous: 'మునుపటి',
        finish: 'ముగించు',
      },
      // Navigation
      nav: {
        dashboard: 'డాష్‌బోర్డ్',
        projects: 'ప్రాజెక్ట్స్',
        templates: 'టెంప్లేట్స్',
        settings: 'సెట్టింగ్స్',
        help: 'సహాయం',
        logout: 'లాగ్అవుట్',
        admin: 'అడ్మిన్',
        reviewer: 'రివ్యూయర్',
        notifications: 'నోటిఫికేషన్స్',
      },
      // Dashboard
      dashboard: {
        title: 'డాష్‌బోర్డ్',
        welcome: 'స్వాగతం',
        stats: {
          started: 'ప్రారంభించిన DPRలు',
          completed: 'పూర్తయినవి',
          avgTime: 'సగటు పూర్తి సమయం',
          acceptanceRate: 'ఆమోదం రేటు',
          languageUsage: 'భాష వినియోగం',
        },
        recentProjects: 'ఇటీవలి ప్రాజెక్ట్స్',
        quickActions: 'త్వరిత చర్యలు',
        startDpr: 'కొత్త DPR ప్రారంభించండి',
        importUdyam: 'ఉద్యమ్ నుండి దిగుమతి చేయండి',
        browseTemplates: 'టెంప్లేట్‌లను బ్రౌజ్ చేయండి',
      },
      // Projects
      projects: {
        title: 'ప్రాజెక్ట్స్',
        new: 'కొత్త ప్రాజెక్ట్',
        status: {
          draft: 'డ్రాఫ్ట్',
          inReview: 'సమీక్షలో',
          submitted: 'సమర్పించబడింది',
          approved: 'ఆమోదించబడింది',
          revisionsRequested: 'సవరణలు అభ్యర్థించబడ్డాయి',
        },
        scheme: 'పథకం',
        type: {
          individual: 'వ్యక్తిగత',
          cluster: 'క్లస్టర్',
        },
        sections: {
          introduction: 'పరిచయం',
          promoter: 'ప్రమోటర్ ప్రొఫైల్',
          market: 'మార్కెట్ విశ్లేషణ',
          technology: 'సాంకేతికత & యంత్రాలు',
          financials: 'ఆర్థిక అంచనాలు',
          risk: 'రిస్క్ అంచనా',
          esg: 'ESG పరిగణనలు',
          annexures: 'అనుబంధాలు',
        },
      },
      // Schemes
      schemes: {
        msecdp: 'MSE-CDP',
        sfurti: 'SFURTI',
        pmegp: 'PMEGP',
        nabard: 'NABARD',
        sidbi: 'SIDBI',
        standard: 'ప్రామాణిక MSME వ్యాపార ప్రణాళిక',
      },
      // Admin
      admin: {
        title: 'అడ్మిన్ కన్సోల్',
        templates: 'టెంప్లేట్ నిర్వహణ',
        rules: 'ధ్రువీకరణ నియమాలు',
        glossary: 'పదకోశం',
        featureFlags: 'ఫీచర్ ఫ్లాగ్‌లు',
        users: 'వినియోగదారు నిర్వహణ',
        auditLogs: 'ఆడిట్ లాగ్‌లు',
        integrations: 'ఇంటిగ్రేషన్స్',
        system: 'సిస్టమ్ సెట్టింగ్స్',
      },
      // Settings
      settings: {
        title: 'సెట్టింగ్స్',
        profile: 'ప్రొఫైల్',
        language: 'భాష',
        voice: 'వాయిస్ సెట్టింగ్స్',
        notifications: 'నోటిఫికేషన్స్',
        privacy: 'గోప్యత',
        selectLanguage: 'భాషను ఎంచుకోండి',
        english: 'ఇంగ్లీష్',
        telugu: 'తెలుగు',
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
