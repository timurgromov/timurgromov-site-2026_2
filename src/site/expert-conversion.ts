import { renderWeddingPricesCta } from "./wedding-prices-cta";
import { renderExpertConversionStyles } from "./expert-conversion-styles";
import { tildaCtaLink } from "./tilda-cta";

export type ExpertConversionEntrypoint = "scenario" | "materials" | "preparation_plan" | "wedding_budget";

interface ExpertConversionContourOptions {
  basePath: string;
  entrypoint: ExpertConversionEntrypoint;
  telegramPlanUrl: string;
  maxPlanUrl: string;
  telegramMeetingUrl: string;
  maxMeetingUrl: string;
  planSource: string;
}

const pagePhotoClasses: Record<ExpertConversionEntrypoint, string> = {
  scenario: "tg-plan-cta__photo--scenario",
  materials: "tg-plan-cta__photo--materials",
  preparation_plan: "tg-plan-cta__photo--preparation-plan",
  wedding_budget: "tg-plan-cta__photo--wedding-budget",
};

// The public home page owns the visual language. This renderer deliberately
// uses the same `tg-plan-cta` and `tg-plan-cta__button` markup/classes rather
// than a second expert-page button design. The only route-level variable is
// the portrait crop, because each article ends at a different visual rhythm.
export const renderExpertConversionContour = ({
  basePath,
  entrypoint,
  telegramPlanUrl,
  maxPlanUrl,
  telegramMeetingUrl,
  maxMeetingUrl,
  planSource,
}: ExpertConversionContourOptions) => {
  const portraitAvifUrl = `${basePath}images/timur-calculator-contact-portrait.avif`;
  const portraitWebpUrl = `${basePath}images/timur-calculator-contact-portrait.webp`;
  // This is the transparent image stencil from the home-page price section
  // ("Честно о ценах"). Keeping its alpha shape means the SEO CTA is an
  // actual extension of the home page rather than a new rounded rectangle.
  const homePhotoMaskUrl = `${basePath}images/tild3134-3130-4739-b462-666632633730______3iiwa_mnwni_1_2_.png`;
  const safeAttrs = 'target="_blank" rel="noopener noreferrer nofollow"';
  const photoClass = pagePhotoClasses[entrypoint];

  return `<section class="expert-conversion" data-testid="expert-conversion-${entrypoint}" aria-label="Материалы и связь с Тимуром">
  ${entrypoint === "materials" ? `${renderWeddingPricesCta(basePath, "webinar")}
    <div class="tg-plan-cta tg-plan-cta--expert tg-plan-cta--webinar-contact">
      <div class="tg-plan-cta__actions">${tildaCtaLink("tg-plan-cta__button tg-plan-cta__button--secondary", "#consultation-contact", "Обсудить свадьбу", 'data-consultation-popup-open data-expert-cta="meeting-popup"')}</div>
    </div>` : `  <section class="tg-plan-cta tg-plan-cta--expert" aria-label="Всё для подготовки к свадьбе">
    <div class="tg-plan-cta__inner">
      <div class="tg-plan-cta__content">
        <h2>Всё для подготовки к свадьбе</h2>
        <p class="tg-plan-cta__text">В Telegram-боте вы получите Калькулятор мероприятий для расчёта свадебного бюджета, полезные материалы, порядок вечера, пример сценария и пошаговый план подготовки к свадьбе. Можно обсудить свою свадьбу с Тимуром или посмотреть сайт ведущего.</p>
        <div class="tg-plan-cta__actions" aria-label="Выбрать следующий шаг">
          ${tildaCtaLink("tg-plan-cta__button tg-plan-cta__button--primary", telegramPlanUrl, "Получить в Telegram", `${safeAttrs} data-plan-source="${planSource}" data-expert-cta="plan-telegram"`)}
          ${tildaCtaLink("tg-plan-cta__button tg-plan-cta__button--secondary", "#consultation-contact", "Обсудить свадьбу", 'data-consultation-popup-open data-expert-cta="meeting-popup"')}
          ${tildaCtaLink("tg-plan-cta__button tg-plan-cta__button--secondary", basePath, "Сайт ведущего", 'data-expert-cta="host-home"')}
        </div>
        <a class="tg-plan-cta__phone" href="tel:+79253900772">+7 925 390 07 72</a>
      </div>
      <picture class="tg-plan-cta__photo ${photoClass}" style="--tg-home-photo-mask:url('${homePhotoMaskUrl}')">
        <source srcset="${portraitAvifUrl}" type="image/avif" />
        <img src="${portraitWebpUrl}" alt="Тимур Громов" width="900" height="1200" loading="lazy" />
      </picture>
    </div>
  </section>`}

  <footer class="expert-conversion__footer">
    <div class="expert-conversion__shell expert-conversion__footer-grid">
      <section><h3>Материалы</h3><a href="${basePath}articles/">Все материалы</a><a href="${basePath}scenario/">Сценарий вечера</a></section>
      <section><h3>Услуги</h3><a href="${basePath}">Свадебный ведущий</a><a href="https://corp.timurgromov.ru" target="_blank" rel="noopener noreferrer">Корпоративы</a></section>
      <section><h3>Доверие</h3><a href="https://dzen.ru/timurgromov" target="_blank" rel="noopener noreferrer">Дзен</a><a href="https://clck.ru/TZjT6" target="_blank" rel="noopener noreferrer">Отзывы</a></section>
      <section><h3>Контакты</h3><a href="${telegramMeetingUrl}" ${safeAttrs}>Telegram</a><a href="tel:+79253900772">+7 925 390-07-72</a></section>
    </div>
  </footer>

  ${renderExpertConversionStyles(basePath)}
</section>`;
};
