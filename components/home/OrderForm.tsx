import { home } from "@/content/home";

/*
 * Форма заказа: пока только вёрстка.
 * Отправка в /api/order → Telegram подключается на шаге 4.
 *
 * Повод и способ получения — настоящие radio-кнопки, стилизованные под чипы:
 * так они работают с клавиатуры и сами попадают в данные формы.
 */

const field =
  "min-h-[52px] w-full rounded-[14px] border-0 bg-ink px-4 text-[16px] font-medium text-cream sm:min-h-[54px] sm:rounded-2xl sm:px-[18px] sm:text-[17px]";
const label = "flex flex-col gap-1.5 text-[13px] font-extrabold sm:gap-2 sm:text-[14px]";

export function OrderForm() {
  return (
    <form className="relative flex min-w-0 flex-col gap-3.5 sm:gap-[18px]" noValidate>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={label}>
          Как тебя зовут
          <input name="name" type="text" autoComplete="given-name" placeholder="Саня" className={field} />
        </label>
        <label className={label}>
          Телефон или Telegram
          <input
            name="contact"
            type="text"
            autoComplete="tel"
            placeholder="@username"
            required
            className={field}
          />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[13px] font-extrabold sm:text-[14px]">Повод</legend>
        <div className="flex flex-wrap gap-2">
          {home.order.reasons.map((reason, i) => (
            <label key={reason} className="cursor-pointer">
              <input
                type="radio"
                name="reason"
                value={reason}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-[18px] text-[15px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                {reason}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={label}>
        Какие цветы любишь, какие нет
        <textarea
          name="flowers"
          rows={4}
          placeholder="Обожает пионы и всё синее. Только без гвоздик, пожалуйста"
          className={`${field} resize-y py-3.5 leading-[1.5] sm:py-4`}
        />
      </label>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={label}>
          Бюджет, плюс-минус
          <input name="budget" type="text" inputMode="numeric" placeholder="₽" className={field} />
        </label>
        <label className={label}>
          Когда нужно
          <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
        </label>
      </div>

      <fieldset>
        <legend className="sr-only">Способ получения</legend>
        <div className="grid grid-cols-2 gap-2 rounded-[18px] bg-ink/12 p-1.5">
          {[
            { value: "delivery", text: "Курьер по Москве" },
            { value: "pickup", text: "Заберу сам" },
          ].map((opt, i) => (
            <label key={opt.value} className="cursor-pointer">
              <input
                type="radio"
                name="delivery"
                value={opt.value}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="flex min-h-[50px] items-center justify-center rounded-[14px] px-2 text-center text-[14px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink sm:text-[15px]">
                {opt.text}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Ловушка для ботов: людям не видна */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Не заполняй это поле
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-[1.45] font-medium">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-ink"
        />
        <span>
          Соглашаюсь на обработку персональных данных. Спамить не будем, честно.
        </span>
      </label>

      <button
        type="submit"
        className="min-h-[58px] cursor-pointer rounded-full bg-ink font-display text-[16px] font-black text-accent transition-transform hover:-translate-y-0.5 sm:min-h-16 sm:text-[19px]"
      >
        Отправить братьям
      </button>
    </form>
  );
}
