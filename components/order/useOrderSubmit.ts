"use client";

import { useCallback, useState } from "react";
import {
  emptyOrder,
  normalizeOrder,
  validateOrder,
  type OrderErrors,
  type OrderPayload,
} from "@/lib/order";

export type SubmitStatus = "idle" | "sending" | "success" | "error";

/** Порядок полей для фокуса на первой ошибке */
const errorOrder: (keyof OrderPayload)[] = ["contact", "date", "consent"];

/**
 * Отправка заявки в /api/order. Общая для всех форм сайта:
 * проверяет поля, шлёт запрос, хранит статус и ошибки.
 */
export function useOrderSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<OrderErrors>({});
  const [serverError, setServerError] = useState("");

  /** Ставит фокус на первое поле с ошибкой внутри container */
  const focusFirstError = useCallback((errs: OrderErrors, container?: HTMLElement | null) => {
    const first = errorOrder.find((k) => errs[k]);
    if (first) container?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, []);

  /** Только проверка, без отправки (для кнопки «Дальше») */
  const check = useCallback(
    (data: Partial<OrderPayload>, container?: HTMLElement | null) => {
      const errs = validateOrder(normalizeOrder({ ...emptyOrder, ...data }));
      setErrors(errs);
      setServerError("");
      focusFirstError(errs, container);
      return Object.keys(errs).length === 0;
    },
    [focusFirstError],
  );

  const submit = useCallback(
    async (data: Partial<OrderPayload>, container?: HTMLElement | null) => {
      if (status === "sending") return false;
      const order = normalizeOrder({ ...emptyOrder, ...data });
      const errs = validateOrder(order);
      setErrors(errs);
      setServerError("");
      if (Object.keys(errs).length > 0) {
        focusFirstError(errs, container);
        return false;
      }

      setStatus("sending");
      try {
        const res = await fetch("/api/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(order),
        });
        const body = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
          errors?: OrderErrors;
        };
        if (res.ok && body.ok) {
          setStatus("success");
          return true;
        }
        if (body.errors) {
          setErrors(body.errors);
          focusFirstError(body.errors, container);
        }
        setServerError(body.error ?? (body.errors ? "" : "Что-то пошло не так. Попробуй ещё раз."));
        setStatus("error");
      } catch {
        setServerError("Нет связи. Проверь интернет и попробуй ещё раз.");
        setStatus("error");
      }
      return false;
    },
    [status, focusFirstError],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setErrors({});
    setServerError("");
  }, []);

  return { status, errors, serverError, check, submit, reset };
}
