import { orderCoffee } from "./cafe-01";
import { rideToCafe } from "./cab-01";
import { bookCab } from "./home-01";
import type { Mission } from "./types";

export const missions: Mission[] = [bookCab, rideToCafe, orderCoffee];

export const getMission = (id: string) => missions.find((m) => m.id === id);
