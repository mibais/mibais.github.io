// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-Cwe7VkIh.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-Dyr7cbCF.js":1,"/assets/404-BYU7Op2q.js":1,"/assets/500-B5BFvwDl.js":1,"/assets/Col-BXFWvLTF.js":1,"/assets/Flclash-BkledYRw.js":1,"/assets/InsightsPanel-D_wNJmzr.js":1,"/assets/InsightsPanel-DbmRF3G-.css":1,"/assets/LeftOutlined-BUIEV0jI.js":1,"/assets/MobileDesk-C82YCFYI.css":1,"/assets/MobileDesk-CGZPOmzS.js":1,"/assets/PhoneAccount-DVK-dm5a.js":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhonePhoto-B5XfCmyy.js":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/Portal-DCBCHctp.css":1,"/assets/Portal-DyLHZlc5.js":1,"/assets/PushSettings-C9rU6CJQ.js":1,"/assets/PushSettings-Do2AoWIz.css":1,"/assets/SupportSettings-DoPOVSXr.css":1,"/assets/SupportSettings-icjh9a9D.js":1,"/assets/SwapOutlined-D5Gccdv5.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/WorkDialog-aKr1olzE.js":1,"/assets/Workbench-BW_krjlY.js":1,"/assets/Workbench-DhqB7Xwx.css":1,"/assets/_baseAssignValue-BHGnvlra.js":1,"/assets/_configurable-GhCgya6k.js":1,"/assets/_url_-BIbgifPC.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/account-CWCYGrbM.js":1,"/assets/account-CmQo8sv2.js":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/action-guide-k9Nq91mZ.js":1,"/assets/activity-BR5xm0XQ.js":1,"/assets/activity-CpGS7uZk.css":1,"/assets/addon-fit-BSQ-iRYS.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-chip-P848t4cC.js":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-KV-XouML.js":1,"/assets/admin-page-header-BNExhGUl.js":1,"/assets/admin-page-header-Bzm9v8ZJ.css":1,"/assets/analysis-DluKauW3.js":1,"/assets/analysis-PaTNkvfp.css":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-C082nZW3.js":1,"/assets/announ-C_spYOCt.js":1,"/assets/announ-DHoNQI54.css":1,"/assets/api-pKFjSDwm.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/authenticator-setup-Oh5bm8if.js":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-JPEyozGj.js":1,"/assets/billing-BwIsNi2p.js":1,"/assets/bought-C0x7UD8Z.js":1,"/assets/bought-DRpVezRa.css":1,"/assets/bought-DjLA4lJR.js":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-CV_Z-xHo.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-xh0vClee.js":1,"/assets/clash_meta_for_android-CDFoyMZj.js":1,"/assets/clash_mi-BN9PpYHy.js":1,"/assets/clash_nyanpasu-BTfNtOqy.js":1,"/assets/clash_party-PY7d7yRk.js":1,"/assets/clash_verge_rev-Czg0hzY-.js":1,"/assets/client-BXY5KGkr.js":1,"/assets/client-DziWpOlo.css":1,"/assets/code-BUU9VZxu.js":1,"/assets/code-COjXazjS.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-Bp31UY6G.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-claim-modal-pGJzVKzO.js":1,"/assets/coupon-format-BZnoNAkt.js":1,"/assets/coupon-qDbbyii7.js":1,"/assets/dayjs-D7ig0CQ5.js":1,"/assets/de-de-Dp1w9sUv.js":1,"/assets/debounce-BI0eF9-Q.js":1,"/assets/direct-BFRJ8fqH.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/dns-profiles-CnSPc1sa.js":1,"/assets/download-DcQ4QBjO.js":1,"/assets/editor-CuQN5OB2.css":1,"/assets/editor-F3hFCINm.js":1,"/assets/en-us-CueVtr-s.js":1,"/assets/event-BgMLrdH0.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-fGU59Sfz.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-CDHCnQg7.js":1,"/assets/faq-CWRuOVFA.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-A5W-3j9D.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-CW1ynHSh.js":1,"/assets/global-menu-BiBiJKeL.css":1,"/assets/global-menu-DQ_TFERi.js":1,"/assets/hasIn-BQiAibu8.js":1,"/assets/help-header.vue_vue_type_script_setup_true_lang-Djw6WOIT.js":1,"/assets/help-links-B9N6hDJp.css":1,"/assets/help-links-BHKm74b2.js":1,"/assets/home-7RYsoi9X.js":1,"/assets/home-BpeYupGB.css":1,"/assets/i18n-runtime-X5k0Oj1n.js":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/import-guide-D_IdWoSF.js":1,"/assets/index--WzYvWoK.js":1,"/assets/index-5KteB87d.js":1,"/assets/index-9RaNhm_j.js":1,"/assets/index-B63iTtfG.js":1,"/assets/index-BKOODDOL.js":1,"/assets/index-BSP5JeyW.js":1,"/assets/index-BTpZElDY.js":1,"/assets/index-BYC8OoyU.js":1,"/assets/index-BZB1UqYa.js":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BhtniwkK.js":1,"/assets/index-Bv0xMYjR.css":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-DMm8gQFQ.js":1,"/assets/index-DOQKd2-K.js":1,"/assets/index-Dgsw3o34.js":1,"/assets/index-DtsVeaZ2.js":1,"/assets/index-VC_iOpn3.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-_RynwjHa.js":1,"/assets/index-fokDxDn8.js":1,"/assets/index-rN8uBViD.css":1,"/assets/index-tJ3HXfwG.js":1,"/assets/index-y8DZLwUH.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-CI0G1mvL.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-esQ3JW14.js":1,"/assets/invite-CCApkhv-.js":1,"/assets/invite-CwFDe_6K.css":1,"/assets/invite-DGBRMg-z.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/ios-register-LZT4oFYh.js":1,"/assets/ja-jp-B3kI79ce.js":1,"/assets/journey-oXZJ4jzf.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/ko-kr-D0hNt66j.js":1,"/assets/login-3xrDLL_4.js":1,"/assets/login-LcHp3imK.css":1,"/assets/managed-DH0YOTQs.js":1,"/assets/manager-DB5zGuG1.css":1,"/assets/manager-LUXeZJ9G.js":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/member-banner-DdewY-rH.js":1,"/assets/membership-3OeC_7D7.js":1,"/assets/membership-BEQTUVLp.js":1,"/assets/monitor-5Ie0GleO.css":1,"/assets/monitor-BQ1JO8vB.js":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-DLFJOBHy.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/myplan-s_XHNnJ4.js":1,"/assets/node-B79ID-jJ.js":1,"/assets/node-BhyO8zTV.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-group-C_4jFm2u.js":1,"/assets/node-list-BXX6Gd51.js":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-DRSyNoUo.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-DTB9FEuu.js":1,"/assets/order-Dt1SleIC.css":1,"/assets/order-confirm-DCC5ar45.css":1,"/assets/order-confirm-Dk9aB9ia.js":1,"/assets/orderCalculator-Brxi9ViL.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/page-feedback-3wau5tys.js":1,"/assets/page-feedback-CYTBp6jj.css":1,"/assets/page-hero-DBcpnGUf.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment-qmvAwWUX.js":1,"/assets/payment.vue_vue_type_script_setup_true_lang-DFPfAVHZ.js":1,"/assets/pictures-C-Li2qha.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-BONDG0Z5.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-group-note-Dq2NbI3M.js":1,"/assets/plan-recommend-uct46WbK.css":1,"/assets/plan-recommend-xzvmpaHF.js":1,"/assets/platform-DR3CZODJ.js":1,"/assets/policy-simulation-CDd89i6q.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-1puF9bUL.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-zOq1cmFF.js":1,"/assets/record-COCsLwjr.css":1,"/assets/record-D8okx9HY.js":1,"/assets/records-header-CShaDy3d.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/redeem-DBkrfIOi.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-Bhz7B3Ye.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-CrsFzpVi.js":1,"/assets/responsiveObserve-Bt9oMWHx.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/routing-Cjn7UrFT.js":1,"/assets/search-tool-DAVC28Gn.js":1,"/assets/security-BCMsqgjN.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/server-D0kcd8Lo.css":1,"/assets/server-DXZKrqM3.js":1,"/assets/server-iMfD8Crl.js":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-Bibjkfqf.js":1,"/assets/settings-nav-DyjqkUTA.js":1,"/assets/shadowrocket-C1n_QWn4.js":1,"/assets/shop-3o1F-ieU.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-CMwgvhFu.js":1,"/assets/shop-DQz0ZuA7.js":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/singbox-D83Niepj.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/smooth-height-COFe-GE_.js":1,"/assets/stash-DFe9aDqf.js":1,"/assets/step-container-BSHB8cwT.js":1,"/assets/step-container-D1aHTNNu.css":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-GxonIRmO.js":1,"/assets/structure-CSozPMzS.js":1,"/assets/sublog-nzLHMfLq.js":1,"/assets/subscription-manager-BBciLVU7.css":1,"/assets/subscription-manager-CrDyeQxd.js":1,"/assets/subscription-purchase-BSDWwvSg.css":1,"/assets/subscription-purchase-bcQnfbj8.js":1,"/assets/subscription-status-BPzoLFvx.js":1,"/assets/subscriptions-B3cWMgHM.js":1,"/assets/support-CVqEYX-u.js":1,"/assets/support-launcher-C9GiUIqf.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/terms-service-eXeQ4zP-.js":1,"/assets/third-part-OJroO79g.js":1,"/assets/transport-BbuhMY-i.js":1,"/assets/troubleshoot-BSd1cwbm.js":1,"/assets/troubleshoot-CciR686E.css":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-DhSM2-27.js":1,"/assets/tutorial-hexlRVnf.js":1,"/assets/tutorial-w8C5EfFr.css":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-Bjn6WPnB.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-D0B9WvLr.js":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/usage-reports-KVnJqYZS.js":1,"/assets/use-faq-OWRQIbyW.js":1,"/assets/useFlexGapSupport-SHu_ckgQ.js":1,"/assets/useRefs-Da0uJzm1.js":1,"/assets/user-5JWqKHYg.js":1,"/assets/user-CG3YZJOT.css":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-Cia04OHf.js":1,"/assets/user-records-B2sdnldq.js":1,"/assets/user-records-DKgUFudS.css":1,"/assets/v2rayN-C_P4SzIG.js":1,"/assets/vue-runtime-C-IE2ABA.js":1,"/assets/wallet-B21cnIsx.js":1,"/assets/wallet-dsTHmKP1.css":1,"/assets/watermark-Di6kGo6c.js":1,"/assets/withdraw-B39JVHzN.js":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-DeLUuUHm.js":1,"/assets/withdraw-kTxC8e0_.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-K4t_CTDi.js":1}};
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
