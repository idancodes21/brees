import type { ImageSourcePropType } from "react-native";

export interface Bank {
  id: string;
  name: string;
  code: string;
  shortName: string;
  image: ImageSourcePropType;
}

export interface DemoBankAccount {
  id: string;
  bankId: string;
  accountName: string;
  accountNumber: string;
  accountType: "SAVINGS" | "CURRENT";
  currency: "NGN";
  balance: number;
}

export interface BankTransaction {
  id: string;
  accountId: string;
  type: "DEBIT" | "CREDIT";
  amount: number;
  narration: string;
  category: string;
  date: string;
}
