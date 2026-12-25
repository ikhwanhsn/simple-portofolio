"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const DevMode = dynamic(() => import("@/components/DevMode"), { ssr: false });

const placeFromTimeZone = (timeZone: string) => {
  const segment = timeZone.split("/").pop() ?? timeZone;
  return segment.replace(/_/g, " ");
};

const countryFromCode = (code: string) => {
  try {
    return (
      new Intl.DisplayNames(undefined, { type: "region" }).of(code) ?? code
    );
  } catch {
    return code;
  }
};

/** Fallback when IP lookup is blocked — common IANA zones → ISO country */
const TIMEZONE_COUNTRY: Record<string, string> = {
  "Asia/Jakarta": "ID",
  "Asia/Makassar": "ID",
  "Asia/Jayapura": "ID",
  "Asia/Singapore": "SG",
  "Asia/Kuala_Lumpur": "MY",
  "Asia/Bangkok": "TH",
  "Asia/Manila": "PH",
  "Asia/Ho_Chi_Minh": "VN",
  "Asia/Tokyo": "JP",
  "Asia/Seoul": "KR",
  "Asia/Shanghai": "CN",
  "Asia/Hong_Kong": "HK",
  "Asia/Taipei": "TW",
  "Asia/Kolkata": "IN",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Pacific/Auckland": "NZ",
  "Europe/London": "GB",
  "Europe/Paris": "FR",
  "Europe/Berlin": "DE",
  "Europe/Amsterdam": "NL",
  "Europe/Madrid": "ES",
  "Europe/Rome": "IT",
  "Europe/Moscow": "RU",
  "Europe/Istanbul": "TR",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Sao_Paulo": "BR",
  "America/Mexico_City": "MX",
  "Africa/Cairo": "EG",
  "Africa/Lagos": "NG",
  "Africa/Johannesburg": "ZA",
};

const FooterStatus = ({ children }: { children: React.ReactNode }) => {
  const opener = useRef<HTMLButtonElement>(null);
  const [country, setCountry] = useState("Local");
  const [localTime, setLocalTime] = useState("--:--");
  const [devOpen, setDevOpen] = useState(false);

  const close = useCallback(() => {
    setDevOpen(false);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fallbackCountry = TIMEZONE_COUNTRY[timeZone]
      ? countryFromCode(TIMEZONE_COUNTRY[timeZone])
      : placeFromTimeZone(timeZone);

    setCountry(fallbackCountry);

    const formatter = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone,
    });

    const updateTime = () => {
      setLocalTime(
        formatter.format(new Date()).toLowerCase().replace(/\s/g, ""),
      );
    };

    updateTime();
    const interval = window.setInterval(updateTime, 60_000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
      <p>
        {country}, {localTime}
      </p>
      {children}
      <button
        type="button"
        ref={opener}
        onClick={() => setDevOpen(true)}
        className="slit"
        aria-haspopup="dialog"
        aria-expanded={devOpen}
      >
        Dev Mode
      </button>
      {devOpen ? <DevMode open={devOpen} onClose={close} /> : null}
    </div>
  );
};

export default FooterStatus;
