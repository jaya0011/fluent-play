import { orderCoffee } from "./cafe-01";
import { rideToCafe } from "./cab-01";
import { friendMessage } from "./chat-01";
import { bookCab } from "./home-01";
import { runningLate } from "./office-01";
import { buyMilk } from "./shop-01";
import { findOffice } from "./street-01";
import { buyTicket, dinnerOut, returnItem, seeDoctor } from "./level2";
import { angryClient, jobInterview, lostBag, wrongOrder } from "./level3";
import type { Mission } from "./types";

export const missions: Mission[] = [
  bookCab, rideToCafe, orderCoffee, buyMilk, findOffice, friendMessage,
  runningLate, dinnerOut, seeDoctor, buyTicket, returnItem,
  jobInterview, angryClient, wrongOrder, lostBag,
];

export const getMission = (id: string) => missions.find((m) => m.id === id);
