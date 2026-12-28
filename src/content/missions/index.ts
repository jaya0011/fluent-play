import { orderCoffee } from "./cafe-01";
import { rideToCafe } from "./cab-01";
import { friendMessage } from "./chat-01";
import { bookCab } from "./home-01";
import { runningLate } from "./office-01";
import { buyMilk } from "./shop-01";
import { findOffice } from "./street-01";
import type { Mission } from "./types";

export const missions: Mission[] = [bookCab, rideToCafe, orderCoffee, buyMilk, findOffice, runningLate, friendMessage];

export const getMission = (id: string) => missions.find((m) => m.id === id);
