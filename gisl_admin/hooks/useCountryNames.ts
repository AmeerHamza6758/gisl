"use client";

import { useEffect, useState } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";

interface Country {
  code: string;
  name: string;
}

/** ISO code → country name map from the backend's static list (loaded once) */
export function useCountryNames() {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    let cancelled = false;
    http
      .get<Country[]>(ENDPOINTS.COUNTRIES.BASE)
      .then((res) => {
        if (!cancelled && Array.isArray(res.data)) setCountries(res.data);
      })
      .catch(() => {
        /* names fall back to ISO codes */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const nameOf = (code: string) => countries.find((c) => c.code === code)?.name ?? code;

  return { countries, nameOf };
}
