import { orderCoffee } from "./cafe-01";
import type { Mission } from "./types";

export const missions: Mission[] = [orderCoffee];

export const getMission = (id: string) => missions.find((m) => m.id === id);
