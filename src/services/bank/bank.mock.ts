import { Bank, DemoBankAccount } from "./bank.types";

export const mockBanks: Bank[] = [
  {
    id: "gtbank",
    name: "Guaranty Trust Bank",
    code: "GTB",
    shortName: "GTBank",
    image: require("../../../assets/images/banks/gt-bank.png"),
  },
  {
    id: "access",
    name: "Access Bank",
    code: "AB",
    shortName: "Access",
    image: require("../../../assets/images/banks/access.png"),
  },
  {
    id: "uba",
    name: "United Bank for Africa",
    code: "UBA",
    shortName: "UBA",
    image: require("../../../assets/images/banks/uba.png"),
  },
  {
    id: "zenith",
    name: "Zenith Bank",
    code: "ZB",
    shortName: "Zenith",
    image: require("../../../assets/images/banks/zenith.png"),
  },
  {
    id: "opay",
    name: "OPay",
    code: "OP",
    shortName: "OPay",
    image: require("../../../assets/images/banks/opay.png"),
  },
];

// Keep your existing mockBankAccounts and getDemoAccounts below.

export const mockBankAccounts: DemoBankAccount[] = [
  {
    id: "demo-gtb-001",
    bankId: "gtbank",
    accountName: "John Doe",
    accountNumber: "**** **** 4821",
    accountType: "SAVINGS",
    currency: "NGN",
    balance: 125000000,
  },
  {
    id: "demo-access-001",
    bankId: "access",
    accountName: "John Doe",
    accountNumber: "**** **** 7290",
    accountType: "SAVINGS",
    currency: "NGN",
    balance: 87500000,
  },
  {
    id: "demo-uba-001",
    bankId: "uba",
    accountName: "John Doe",
    accountNumber: "**** **** 3145",
    accountType: "CURRENT",
    currency: "NGN",
    balance: 230000000,
  },
  {
    id: "demo-zenith-001",
    bankId: "zenith",
    accountName: "John Doe",
    accountNumber: "**** **** 6158",
    accountType: "SAVINGS",
    currency: "NGN",
    balance: 54000000,
  },
  {
    id: "demo-opay-001",
    bankId: "opay",
    accountName: "John Doe",
    accountNumber: "**** **** 9082",
    accountType: "SAVINGS",
    currency: "NGN",
    balance: 32000000,
  },
];

export const getDemoAccounts = (bankId: string) => {
  return mockBankAccounts.filter((account) => account.bankId === bankId);
};
