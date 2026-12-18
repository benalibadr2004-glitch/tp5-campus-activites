import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

const Ctx = createContext({
  inscrits: [] as string[],
  toggle: (_id: string) => {},
  isInscrit: (_id: string) => false,
});

export function InscriptionsProvider({ children }: { children: ReactNode }) {
  const [inscrits, setInscrits] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("mes-inscriptions").then((v) => {
      if (v) setInscrits(JSON.parse(v));
    });
  }, []);

  const toggle = (id: string) => {
    setInscrits((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      AsyncStorage.setItem("mes-inscriptions", JSON.stringify(next));
      return next;
    });
  };

  const isInscrit = (id: string) => inscrits.includes(id);
  return <Ctx.Provider value={{ inscrits, toggle, isInscrit }}>{children}</Ctx.Provider>;
}
export const useInscriptions = () => useContext(Ctx);