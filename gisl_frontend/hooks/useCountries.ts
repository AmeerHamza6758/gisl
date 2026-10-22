"use client";

import { useState, useEffect } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import { COUNTRIES, Country } from "@/lib/countries";

export function useCountries(search?: string) {
  const [countries, setCountries] = useState<Country[]>([...COUNTRIES]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);

    http
      .get<Country[]>(ENDPOINTS.COUNTRIES.BASE, {
        params: search ? { search } : undefined,
      })
      .then((res) => {
        if (active && res.data && res.data.length > 0) {
          setCountries(res.data);
        }
      })
      .catch(() => {
        if (active && search) {
          const q = search.toLowerCase();
          setCountries(
            COUNTRIES.filter(
              (c) =>
                c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
            )
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search]);

  return { countries, isLoading };
}

export default useCountries;
