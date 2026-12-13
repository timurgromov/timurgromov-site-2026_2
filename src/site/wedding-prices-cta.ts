import { tildaCtaLink } from "./tilda-cta";

export const weddingPricesPages = {
  "/articles/byudzhet-svadby-v-moskve/": "budget",
  "/articles/plan-podgotovki-k-svadbe/": "plan",
  "/scenario/": "scenario",
  "/materials/": "webinar",
} as const;

type WeddingPricesPage = (typeof weddingPricesPages)[keyof typeof weddingPricesPages];

export const renderWeddingPricesCta = (basePath: string, page: WeddingPricesPage) => {
  const mask = `${basePath}images/tild3134-3130-4739-b462-666632633730______3iiwa_mnwni_1_2_.png`;
  return `<aside class="expert-conversion wedding-prices-cta" aria-labelledby="wedding-prices-${page}-title">
    <div class="tg-plan-cta tg-plan-cta--expert">
      <div class="tg-plan-cta__inner">
        <div class="tg-plan-cta__content">
          <h2 id="wedding-prices-${page}-title">Тимур Громов —<br>ведущий на свадьбу</h2>
          <p class="tg-plan-cta__text">Свадебные программы с DJ. Выберите дату, чтобы узнать стоимость.</p>
          <div class="tg-plan-cta__actions">
            ${tildaCtaLink("tg-plan-cta__button tg-plan-cta__button--primary", `${basePath}#price`, "Цены и форматы на сайте", `data-wedding-prices="${page}"`)}
          </div>
        </div>
        <picture class="tg-plan-cta__photo" style="--tg-home-photo-mask:url('${mask}')">
          <source srcset="${basePath}images/timur-wedding-prices-portrait.avif" type="image/avif">
          <img src="${basePath}images/timur-wedding-prices-portrait.webp" alt="Тимур Громов с микрофоном" width="900" height="1350" loading="lazy" decoding="async">
        </picture>
      </div>
    </div>
  </aside>
  <style>
    .wedding-prices-cta.expert-conversion{box-sizing:border-box;margin:24px 0 0;border-radius:28px;box-shadow:0 20px 48px rgba(36,29,25,.06);background:#fffefa;text-align:left}
    .expert-conversion > .wedding-prices-cta{width:min(1080px,calc(100% - 48px));margin:32px auto 16px}
    .wedding-prices-cta .tg-plan-cta--expert{margin:0;padding:32px 38px;background:transparent}
    .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__inner{width:100%;gap:36px;grid-template-columns:minmax(0,1.05fr) minmax(0,.84fr)}
    .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__actions{display:block;width:min(100%,365px);margin-top:22px}
    .wedding-prices-cta .tg-plan-cta--expert .tg-tilda-cta{--tg-cta-height:42px;--tg-cta-arrow-box:42px;--tg-cta-icon-size:14px;--tg-cta-font-size:14px}
    .wedding-prices-cta .tg-plan-cta--expert h2{margin-bottom:12px;font-size:clamp(42px,4.2vw,54px)}
    .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__text{font-size:18px}
    .wedding-prices-cta .tg-plan-cta--expert .tg-tilda-cta:focus-visible{outline:2px solid #9a3212;outline-offset:4px}
    .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__photo img{object-position:50% 37.5%;filter:none}
    @media(max-width:640px){
      .expert-conversion > .wedding-prices-cta{width:calc(100% - 36px)}
      .wedding-prices-cta .tg-plan-cta--expert{padding:22px 18px 24px}
      .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__inner{grid-template-columns:minmax(0,1fr);gap:20px}
      .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__photo{width:100%}
      .wedding-prices-cta .tg-plan-cta--expert h2{font-size:39px}
      .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__text{font-size:16px}
      .wedding-prices-cta .tg-plan-cta--expert .tg-plan-cta__actions{width:100%;margin-top:18px}
      .wedding-prices-cta .tg-plan-cta--expert .tg-tilda-cta{--tg-cta-height:48px;--tg-cta-arrow-box:48px;--tg-cta-font-size:13px}
      .wedding-prices-cta .tg-tilda-cta__label{padding-inline:6px;white-space:normal;text-align:center}
    }
  </style>`;
};
