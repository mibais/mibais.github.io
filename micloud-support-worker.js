// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-YRwXRgme.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-BYqjPkHm.js":1,"/assets/404-D9sSx-aZ.js":1,"/assets/500-CRAo5ZVz.js":1,"/assets/AiBrief-DWnHorXq.js":1,"/assets/AiBrief-x19mxzfW.css":1,"/assets/AiSettings-DuJEG9zz.css":1,"/assets/AiSettings-J-OAB0tp.js":1,"/assets/Col-CA5roSnl.js":1,"/assets/Flclash-DGu-tuFE.js":1,"/assets/HoursSettings-9mBL8jPO.css":1,"/assets/HoursSettings-PZPA7bqw.js":1,"/assets/InsightsPanel-0pXMxNsh.js":1,"/assets/InsightsPanel-CdThuTLc.css":1,"/assets/LeftOutlined-BsNMCkdy.js":1,"/assets/MobileDesk-0pD6J69q.css":1,"/assets/MobileDesk-BKxVcGtN.js":1,"/assets/NeedInput-BDhFqwkN.js":1,"/assets/NeedInput-DSCaQ5B5.css":1,"/assets/PhoneAccount-DILcMwU8.js":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhonePhoto-CX8meADR.js":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/PhraseSettings-CdbHNabT.css":1,"/assets/PhraseSettings-sRN4JPVX.js":1,"/assets/Portal-DCBCHctp.css":1,"/assets/Portal-TjFXDxOG.js":1,"/assets/PushSettings-BLHgbrNN.css":1,"/assets/PushSettings-Beb17kJG.js":1,"/assets/ReceptionRules-BtnePaDg.css":1,"/assets/ReceptionRules-DdmS6ui8.js":1,"/assets/ReplyMaterials-CmJHg91D.js":1,"/assets/ReplyMaterials-O6Sda6H8.css":1,"/assets/SupportSettings-CxmVfZMQ.css":1,"/assets/SupportSettings-Dcak0VzR.js":1,"/assets/SwapOutlined-L0lH49XD.js":1,"/assets/WorkDialog-CTEpKN4o.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/Workbench-BqSHZ8Jm.js":1,"/assets/Workbench-UnUurqnB.css":1,"/assets/WritingHelp-DUUnWb4h.css":1,"/assets/WritingHelp-Dw_Eqrca.js":1,"/assets/_baseAssignValue-BrvqVrBO.js":1,"/assets/_configurable-GhCgya6k.js":1,"/assets/_url_-BIbgifPC.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/account-CU63ZeJR.js":1,"/assets/account-DPuZmG0V.js":1,"/assets/action-guide-Cxr0e5ZZ.js":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/activity-CYgOz2RA.js":1,"/assets/activity-DT0WSPhL.css":1,"/assets/addon-fit-BrRBz2PK.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-chip-UuwEIr-w.js":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-CMkW0kCW.js":1,"/assets/admin-page-header-Bzm9v8ZJ.css":1,"/assets/admin-page-header-C9Hjhm5z.js":1,"/assets/ai-CLV0xgqY.css":1,"/assets/ai-h_eEw9cz.js":1,"/assets/analysis-DEK09II9.js":1,"/assets/analysis-sBnpUrjK.css":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-BPbL_C2O.css":1,"/assets/announ-C6VoKal3.js":1,"/assets/announ-DjJg_xHn.js":1,"/assets/api-BdYR0FuT.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/authenticator-setup-GDNNHaRi.js":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-8tgpw_eV.js":1,"/assets/billing-DrIitdKG.js":1,"/assets/bought-CGnRkRas.js":1,"/assets/bought-CkCxmxBg.js":1,"/assets/bought-DRpVezRa.css":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-Cx_IW5Wf.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-BUUe9q9v.js":1,"/assets/clash_meta_for_android-LXTTgVCe.js":1,"/assets/clash_mi-CKd8_sqY.js":1,"/assets/clash_nyanpasu-BZpSfXRb.js":1,"/assets/clash_party-CBcXFQtz.js":1,"/assets/clash_verge_rev-D2JHPz92.js":1,"/assets/client-D6w89iYN.js":1,"/assets/client-DziWpOlo.css":1,"/assets/code-C4-2Isa3.js":1,"/assets/code-qx3OYCcY.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-BHK3mjxJ.js":1,"/assets/coupon-CrjAouH5.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-claim-modal-B7-771fp.js":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-format-DLrwjFM-.js":1,"/assets/dayjs-7mY25oq4.js":1,"/assets/de-de-Upq4TQgR.js":1,"/assets/debounce-D3RCoE8X.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/direct-DufTDM_H.js":1,"/assets/dns-profiles-C9qUSwin.js":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/download-Dg8PWS7y.js":1,"/assets/editor-DKearfXQ.css":1,"/assets/editor-DxvDNUCO.js":1,"/assets/en-us-XNxUOmmD.js":1,"/assets/event-Bs3f24D0.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-C1yH4b9S.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-Cu2Fo2cn.js":1,"/assets/faq-g0yIxlDs.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-DCPJrDYM.js":1,"/assets/formatting-_I91l4xj.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-DYWBQHZl.js":1,"/assets/global-menu-BiBiJKeL.css":1,"/assets/global-menu-aurycqog.js":1,"/assets/hasIn-Cd_kQ_D7.js":1,"/assets/help-header.vue_vue_type_script_setup_true_lang-CMMrD2rT.js":1,"/assets/help-links-B9N6hDJp.css":1,"/assets/help-links-nxvjIfNw.js":1,"/assets/home-BJuSoW-e.js":1,"/assets/home-JKEcYDEG.css":1,"/assets/i18n-runtime-X5k0Oj1n.js":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/import-guide-CCb5O4S_.js":1,"/assets/index-B0JByWQm.js":1,"/assets/index-B1gi_O-_.js":1,"/assets/index-BLZMVkgL.js":1,"/assets/index-BSOTCDj2.js":1,"/assets/index-BTn_2mm_.js":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BcjOHZUh.css":1,"/assets/index-BiHOTUaL.js":1,"/assets/index-Bn-rjuM9.js":1,"/assets/index-By-OD3Xe.css":1,"/assets/index-BzRCVhVy.js":1,"/assets/index-CAgZ2tLv.js":1,"/assets/index-DGtEJquj.js":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-DJdgtv8K.js":1,"/assets/index-DVQcgm6u.js":1,"/assets/index-DgbO5e6N.js":1,"/assets/index-K9i6xq90.js":1,"/assets/index-MrVaFb-Q.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-_I5ZH3tX.js":1,"/assets/index-bR7RNevz.js":1,"/assets/index-wF7XECr8.js":1,"/assets/index-x65wMmyg.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-CZxkRJFY.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-CdSAd6UJ.js":1,"/assets/invite-CZOYdpf7.js":1,"/assets/invite-CwFDe_6K.css":1,"/assets/invite-KhoFHK3X.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/ios-register-D29VzXMX.js":1,"/assets/ja-jp-CSdno0nG.js":1,"/assets/journey-CLUuV3yA.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/ko-kr-q4P-x3t7.js":1,"/assets/login-D0yNb0lS.js":1,"/assets/login-LcHp3imK.css":1,"/assets/managed-J420pM4G.js":1,"/assets/manager-CIq3UpVC.css":1,"/assets/manager-Dh5KHbE9.js":1,"/assets/member-banner-BgzuPruR.js":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/membership-CNVdn8GX.js":1,"/assets/membership-D9viYf5v.js":1,"/assets/monitor-Dlm_Ja5L.js":1,"/assets/monitor-DqDlDAPZ.css":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-BDtaRq0y.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/myplan-DsZH3TdC.js":1,"/assets/node-BbnGy-62.js":1,"/assets/node-DGJ4rs84.js":1,"/assets/node-group-B4Y_vOTw.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/node-list-DfghB1TD.js":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-Ci71O0fl.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-BkrfxAJa.css":1,"/assets/order-confirm-Bw5yVa4s.js":1,"/assets/order-confirm-DCC5ar45.css":1,"/assets/order-pGsDVPOJ.js":1,"/assets/orderCalculator-Cq8gyOvr.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/page-feedback-ByY88YEQ.js":1,"/assets/page-feedback-CYTBp6jj.css":1,"/assets/page-hero-CI1DhqX6.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment-AMPCUYR-.js":1,"/assets/payment.vue_vue_type_script_setup_true_lang-CcBb6BwQ.js":1,"/assets/pictures-CPoOI469.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-benefits-Ce4g9Pp9.js":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-group-note-BfhUwKYn.js":1,"/assets/plan-recommend-C85xEPsO.js":1,"/assets/plan-recommend-uct46WbK.css":1,"/assets/platform-BaUDF2Bh.js":1,"/assets/policy-simulation-DDclX4LP.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-68JJ0Ov3.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-C6hcUoj3.js":1,"/assets/record-COCsLwjr.css":1,"/assets/record-_EDnCrHw.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/records-header-o3daF0zy.js":1,"/assets/redeem-2AxQNzqc.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-ByYS4CZB.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-DkM0oD1X.js":1,"/assets/responsiveObserve-hhomDGm6.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/routing-DoaWYvLL.js":1,"/assets/search-tool-C1zvnDm2.js":1,"/assets/security-B20DKH7Y.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/server-CLTUnV6f.js":1,"/assets/server-CMZFaa1U.js":1,"/assets/server-D0kcd8Lo.css":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-Bibjkfqf.js":1,"/assets/settings-nav-BnjYvUaq.js":1,"/assets/shadowrocket-CsYmqDq-.js":1,"/assets/shop-7PETaueV.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/shop-tfTCWAu-.js":1,"/assets/shop-xP-lv--H.js":1,"/assets/singbox-BU8rGNV0.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/smooth-height-CishZ46_.js":1,"/assets/stash-j7syBos4.js":1,"/assets/step-container-D1aHTNNu.css":1,"/assets/step-container-DTdvywsn.js":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-CL0yWxGm.js":1,"/assets/structure-D3cdCs2V.js":1,"/assets/sublog-x88tU3CB.js":1,"/assets/subscription-manager-BBciLVU7.css":1,"/assets/subscription-manager-Bn9PWWJH.js":1,"/assets/subscription-purchase-BSDWwvSg.css":1,"/assets/subscription-purchase-CrXnoLNj.js":1,"/assets/subscription-status-BPzoLFvx.js":1,"/assets/subscriptions-D-PzAvh3.js":1,"/assets/support-D7DIbrwF.js":1,"/assets/support-launcher-D2Hno2KO.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/terms-service-3-du2ks6.js":1,"/assets/third-part-EaVlafTl.js":1,"/assets/transport-DajX3chU.js":1,"/assets/troubleshoot-BWshDE0T.css":1,"/assets/troubleshoot-DGoE1mG3.js":1,"/assets/tutorial-B_jAqje0.css":1,"/assets/tutorial-BsBQXbWT.js":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-k79c4Wbm.js":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-BsQqkSrp.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-CyRxzC0-.js":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/usage-reports-YdKnOUpl.js":1,"/assets/use-faq-DVldgfoQ.js":1,"/assets/useFlexGapSupport-DInprbHU.js":1,"/assets/useRefs-Da0uJzm1.js":1,"/assets/user-CG3YZJOT.css":1,"/assets/user-DPRjQeTN.js":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-CPDb8b3W.js":1,"/assets/user-records-DKgUFudS.css":1,"/assets/user-records-zbD8CuZA.js":1,"/assets/v2rayN-aXQu71PY.js":1,"/assets/vue-runtime-C-IE2ABA.js":1,"/assets/wallet-BpaXaw2X.js":1,"/assets/wallet-dsTHmKP1.css":1,"/assets/watermark-DRJ_qqK9.js":1,"/assets/withdraw-BTkaQqUg.js":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-CM0icoh6.js":1,"/assets/withdraw-lq94fZC5.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-CWVj2pbh.js":1}};
const assetPrefix = 'micloud-desk-assets-';
const assetCache = assetPrefix + (releaseAssets?.build || 'dev');
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    if (!releaseAssets) return;
    const obsolete = (await caches.keys()).filter(k => k.startsWith(assetPrefix) && k !== assetCache);
    await Promise.all(obsolete.map(key => caches.delete(key)));
  })().catch(() => {}));
});
let writingAssets = Promise.resolve();
self.addEventListener('fetch', event => {
  const req = event.request;
  if (!releaseAssets || req.method !== 'GET' || !['style','script'].includes(req.destination) ||
      req.headers.has('Authorization') || req.headers.has('Range')) return;
  const url = new URL(req.url);
  if (url.origin !== (releaseAssets.origin || self.location.origin) || url.search ||
      !Object.hasOwn(releaseAssets.files, url.pathname)) return;
  const result = (async () => {
    const cache = await caches.open(assetCache).catch(() => null);
    const hit = await cache?.match(req).catch(() => undefined);
    if (hit) return { response:hit };
    const response = await fetch(req);
    if (!cache || response.status !== 200 || response.redirected ||
        !/javascript|text\/css/i.test(response.headers.get('Content-Type') || '') ||
        /no-store|private/i.test(response.headers.get('Cache-Control') || '')) return { response };
    const copy = response.clone();
    writingAssets = writingAssets.then(async () => {
      const keys = await cache.keys();
      if (keys.length >= 48) await cache.delete(keys[0]);
      await cache.put(req,copy);
    }).catch(() => {});
    return { response, saved:writingAssets };
  })();
  event.respondWith(result.then(r => r.response));
  event.waitUntil(result.then(r => r.saved).catch(() => {}));
});
// Serialise push bursts and foreground reconciliation. No content or user names on disk.
const badgeCache = 'micloud-desk-count-v1';
const badgeKey = new URL('pending', self.registration.scope + '/').href;
let pendingBadges = Promise.resolve();
function badges(add, remove = [], replace = false) {
  pendingBadges = pendingBadges.then(async () => {
    if (!self.navigator?.setAppBadge) return;
    const cache = await caches.open(badgeCache);
    const previous = !replace && await cache.match(badgeKey);
    const ids = new Set(previous ? await previous.json() : []);
    for (const id of remove) ids.delete(id);
    for (const id of add) if (Number.isSafeInteger(id) && id > 0) ids.add(id);
    if (ids.size) {
      await cache.put(badgeKey, new Response(JSON.stringify([...ids].slice(-500))));
      await self.navigator.setAppBadge(ids.size);
    } else {
      await caches.delete(badgeCache);
      await self.navigator.clearAppBadge();
    }
  }).catch(() => {});
  return pendingBadges;
}
self.addEventListener('message', event => {
  if (event.origin !== self.location.origin) return;
  const data = event.data;
  if (data?.type === 'desk-clear') event.waitUntil(badges([], [], true));
  if (data?.type === 'desk-count' && Array.isArray(data.waiting) && Array.isArray(data.seen))
    event.waitUntil(badges(data.waiting, data.seen, data.complete === true));
});
self.addEventListener('push', event => {
  let payload = {};
  try { payload = event.data?.json() || {}; } catch { /* show a generic notification */ }
  const id = Number.isSafeInteger(payload.conversation) && payload.conversation > 0 ? payload.conversation : 0;
  const test = payload.test === true;
  const due = !test && id > 0 && payload.followup === true;
  const name = typeof payload.username === 'string' ? payload.username : '';
  const preview = typeof payload.preview === 'string' ? payload.preview : '';
  const title = name || '米白云客服';
  const body = test ? '测试通知 · ' + (preview || '这台设备可以接收客服提醒。')
    : due ? '跟进到期，点击查看会话。' : preview || '有新消息需要人工回复。';
  if (id && !test && !due) event.waitUntil(badges([id]));
  event.waitUntil(self.registration.showNotification(title, {
    body, tag: test ? 'support-test' : (due ? 'followup-' : 'support-') + id, renotify: !test && !due,
    icon: '/apple-touch-icon.png', badge: '/favicon.png', data: { id }
  }));
});
// Vue Router 站内切换后，WindowClient.url 仍可能是最初打开的首页。
// 先探测工作台是否实际挂载，只有响应的页面才会收到会话编号。
function findDesk(tab) {
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => finish(false), 400);
    function finish(active) {
      clearTimeout(timer);
      channel.port1.close();
      resolve(active ? tab : null);
    }
    channel.port1.onmessage = e => finish(e.data === 'support-active');
    try { tab.postMessage({ type: 'support-probe' }, [channel.port2]); }
    catch { finish(false); }
  });
}
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const id = event.notification.data?.id;
  const target = new URL('/admin/support', self.location.origin);
  if (Number.isSafeInteger(id) && id > 0) target.searchParams.set('conversation', String(id));
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const desks = await Promise.all(windows.filter(tab => new URL(tab.url).origin === target.origin).map(findDesk));
    const existing = desks.find(Boolean);
    if (!existing) return self.clients.openWindow(target.href);
    existing.postMessage({ type: 'support-open', id });
    return existing.focus();
  })());
});
