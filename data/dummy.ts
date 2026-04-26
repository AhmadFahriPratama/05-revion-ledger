import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "05",
  "folder": "05-revion-ledger",
  "appName": "Revion Ledger",
  "domain": "Bookkeeping",
  "heroHeadline": "Accurate bookkeeping, simplified",
  "heroSubtitle": "Maintain your general ledger with precision. Track debits, credits, and balances without the headache of complex accounting software.",
  "features": [
    {
      "icon": "BookOpen",
      "title": "General Ledger",
      "description": "Keep a clean, chronological record of all your financial entries."
    },
    {
      "icon": "Scale",
      "title": "Double-Entry Ready",
      "description": "Ensure your books are always balanced with standard debit/credit columns."
    },
    {
      "icon": "FolderTree",
      "title": "Chart of Accounts",
      "description": "Organize transactions by standard accounting categories."
    },
    {
      "icon": "FileBarChart",
      "title": "Balance Summaries",
      "description": "Instantly view total assets, liabilities, and net income."
    }
  ],
  "stats": [
    {
      "label": "Total Assets",
      "value": "Rp 1.450.000.000",
      "trend": "+5%"
    },
    {
      "label": "Total Liabilities",
      "value": "Rp 320.000.000",
      "trend": "-2%"
    },
    {
      "label": "Net Income (YTD)",
      "value": "Rp 425.500.000",
      "trend": "+12%"
    },
    {
      "label": "Entries This Month",
      "value": "142",
      "trend": "+8"
    }
  ],
  "tableColumns": [
    {
      "key": "date",
      "label": "Date"
    },
    {
      "key": "account",
      "label": "Account"
    },
    {
      "key": "description",
      "label": "Description"
    },
    {
      "key": "debit",
      "label": "Debit"
    },
    {
      "key": "credit",
      "label": "Credit"
    },
    {
      "key": "balance",
      "label": "Balance"
    },
    {
      "key": "status",
      "label": "Status"
    }
  ],
  "tableRows": [
    {
      "id": "JRN-1001",
      "date": "2026-04-01",
      "account": "101 - Cash in Bank",
      "description": "Initial Capital Deposit",
      "debit": "Rp 100.000.000",
      "credit": "-",
      "balance": "Rp 100.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1002",
      "date": "2026-04-01",
      "account": "301 - Owner's Equity",
      "description": "Initial Capital Deposit",
      "debit": "-",
      "credit": "Rp 100.000.000",
      "balance": "Rp 100.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1003",
      "date": "2026-04-05",
      "account": "501 - Rent Expense",
      "description": "Office Rent April",
      "debit": "Rp 15.000.000",
      "credit": "-",
      "balance": "Rp 15.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1004",
      "date": "2026-04-05",
      "account": "101 - Cash in Bank",
      "description": "Office Rent April",
      "debit": "-",
      "credit": "Rp 15.000.000",
      "balance": "Rp 85.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1005",
      "date": "2026-04-10",
      "account": "102 - Accounts Receivable",
      "description": "Invoice #001 to PT Jaya",
      "debit": "Rp 45.000.000",
      "credit": "-",
      "balance": "Rp 45.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1006",
      "date": "2026-04-10",
      "account": "401 - Sales Revenue",
      "description": "Invoice #001 to PT Jaya",
      "debit": "-",
      "credit": "Rp 45.000.000",
      "balance": "Rp 45.000.000",
      "status": "Posted"
    },
    {
      "id": "JRN-1007",
      "date": "2026-04-25",
      "account": "502 - Utility Expense",
      "description": "Electricity Bill",
      "debit": "Rp 2.500.000",
      "credit": "-",
      "balance": "Rp 2.500.000",
      "status": "Draft"
    },
    {
      "id": "JRN-1008",
      "date": "2026-04-26",
      "account": "101 - Cash in Bank",
      "description": "Cancelled Payment",
      "debit": "-",
      "credit": "-",
      "balance": "Rp 85.000.000",
      "status": "Voided"
    }
  ],
  "statuses": [
    "Posted",
    "Draft",
    "Voided"
  ],
  "ctaHeadline": "Keep your books in perfect order",
  "ctaSubtitle": "Ensure compliance and clarity with our traditional ledger system.",
  "ctaButtonText": "Add Journal Entry",
  "readmeDescription": "A traditional bookkeeping application focused on double-entry ledger management.",
  "readmeFeaturesList": [
    "Debit/Credit entry system",
    "Chart of accounts",
    "Balance sheet summaries",
    "Journal entry tracking"
  ],
  "theme": {
    "heroLayout": "left",
    "navStyle": "gradient",
    "cardStyle": "accent",
    "primary": "#228b22",
    "secondary": "#f5fffa",
    "accent": "#2f4f4f",
    "background": "#faf9f6",
    "text": "#333333",
    "heroGradient": "linear-gradient(135deg, rgba(34, 139, 34, 0.98) 0%, rgba(245, 255, 250, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(245, 255, 250, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(47, 79, 79, 0.14) 0%, transparent 28%)",
    "surface": "rgba(34, 139, 34, 0.05)",
    "surfaceStrong": "rgba(34, 139, 34, 0.08)",
    "border": "rgba(34, 139, 34, 0.12)",
    "borderStrong": "rgba(34, 139, 34, 0.22)",
    "softText": "rgba(51, 51, 51, 0.72)",
    "primarySoft": "rgba(34, 139, 34, 0.12)",
    "secondarySoft": "rgba(245, 255, 250, 0.12)",
    "secondaryStrong": "rgba(245, 255, 250, 0.18)",
    "accentSoft": "rgba(47, 79, 79, 0.8)"
  }
};
