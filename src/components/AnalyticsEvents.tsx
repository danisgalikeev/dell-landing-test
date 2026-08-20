"use client";

import { useEffect } from "react";

declare global {
    interface Window {
        dataLayer?: Array<Record<string, unknown>>;
        gtag?: (command: "event", eventName: string, params?: Record<string, unknown>) => void;
        ym?: (counterId: number, method: "reachGoal", goal: string, params?: Record<string, unknown>) => void;
    }
}

const yandexMetrikaId = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID);

export function AnalyticsEvents() {
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            const target = event.target;
            if (!(target instanceof Element)) return;

            const cta = target.closest<HTMLElement>("[data-analytics-event]");
            if (!cta) return;

            const eventName = cta.dataset.analyticsEvent ?? "cta_click";
            const label = cta.dataset.analyticsLabel ?? cta.textContent?.trim() ?? "unknown_cta";
            const href = cta instanceof HTMLAnchorElement ? cta.href : undefined;
            const payload = {
                event_category: "cta",
                event_label: label,
                link_url: href,
            };

            window.dataLayer = window.dataLayer ?? [];
            window.dataLayer.push({
                event: eventName,
                ...payload,
            });

            window.gtag?.("event", eventName, payload);

            if (Number.isFinite(yandexMetrikaId) && yandexMetrikaId > 0) {
                window.ym?.(yandexMetrikaId, "reachGoal", eventName, payload);
            }
        };

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    return null;
}
