// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-DNS0wlf9.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-CmoWE495.js":1,"/assets/404-BmyGR7rT.js":1,"/assets/500-NtuvcXrq.js":1,"/assets/Col-BtFAls6u.js":1,"/assets/Flclash-CDdrlAGW.js":1,"/assets/InsightsPanel-BFtMAKGe.js":1,"/assets/InsightsPanel-DbmRF3G-.css":1,"/assets/LeftOutlined-Dz2yoEY1.js":1,"/assets/MobileDesk-C3VX-ZWK.css":1,"/assets/MobileDesk-DS6WZc-w.js":1,"/assets/PhoneAccount-B04WlN0L.js":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhonePhoto-CPq2oons.js":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/Portal-C8Iziglq.js":1,"/assets/Portal-DCBCHctp.css":1,"/assets/PushSettings-Do2AoWIz.css":1,"/assets/PushSettings-kukliJ0x.js":1,"/assets/SupportSettings-Bxt_hFsh.js":1,"/assets/SupportSettings-DoPOVSXr.css":1,"/assets/SwapOutlined-Bgm6O8gU.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/WorkDialog-KjvgGTnC.js":1,"/assets/Workbench-BBpVy2zS.js":1,"/assets/Workbench-DpB2-lhB.css":1,"/assets/_baseAssignValue-IQ7otqYD.js":1,"/assets/_url_-D7W-yIpp.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/account-Cgwc88FF.js":1,"/assets/account-DXhsoes_.js":1,"/assets/action-guide-CLB_V9NV.js":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/activity-CpGS7uZk.css":1,"/assets/activity-CuE6leIp.js":1,"/assets/addon-fit-CubhlWG8.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-chip-D8I82JEV.js":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-Dv5FYuar.js":1,"/assets/admin-page-header-BTLzqEEQ.css":1,"/assets/admin-page-header-BYeZPYRs.js":1,"/assets/analysis-B9DZ8hXW.js":1,"/assets/analysis-PaTNkvfp.css":1,"/assets/announ-B0Zwq-lt.js":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-DHoNQI54.css":1,"/assets/announ-P8Kv0ozP.js":1,"/assets/api-BzYQgxKn.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/authenticator-setup-Ou9Sb2i0.js":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-C0FrqtQE.js":1,"/assets/billing-BTXer3s3.js":1,"/assets/bought-BHZQ99Ck.js":1,"/assets/bought-CqVdtmDq.js":1,"/assets/bought-DcDD8kDq.css":1,"/assets/bought-lxMtR-t8.js":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-CCtImq4W.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-CPKuYKSv.js":1,"/assets/clash_meta_for_android-DdMoqOJe.js":1,"/assets/clash_mi-CcsOTlXB.js":1,"/assets/clash_nyanpasu-DxVgPC0O.js":1,"/assets/clash_party-DYkxOc0G.js":1,"/assets/clash_verge_rev-Dh1MfuOk.js":1,"/assets/client-CL8wutDq.js":1,"/assets/client-DziWpOlo.css":1,"/assets/code-CvTeztsh.js":1,"/assets/code-DWM8DIlX.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-DdO2XevE.js":1,"/assets/coupon-Di1XFN87.js":1,"/assets/coupon-claim-modal-CUoqO6L_.js":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-format-BFqz9Kt4.js":1,"/assets/dayjs-sPWJXWhm.js":1,"/assets/debounce-CqfR0iRr.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/direct-Dt-x_peJ.js":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/dns-profiles-DgN1rAFX.js":1,"/assets/download-2tzojjM3.js":1,"/assets/editor-BeiDd4wB.js":1,"/assets/editor-CuQN5OB2.css":1,"/assets/event-B9OdXT_H.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-CEC4bxaE.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-CNNkPZXJ.js":1,"/assets/faq-DHCKjTCT.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-nt4mD0Q6.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-Bs9pMCf4.js":1,"/assets/global-menu-BBGTDkAn.js":1,"/assets/global-menu-DQI2ToY8.css":1,"/assets/hasIn-DvEvvYJN.js":1,"/assets/help-header-B9f_CmYz.css":1,"/assets/help-header-DPhk_v1M.js":1,"/assets/home-DOqEm-Lm.js":1,"/assets/home-DrIItcJk.css":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/import-guide-DkehQhOy.js":1,"/assets/index-2EZ71KOb.js":1,"/assets/index-B3fIcic8.js":1,"/assets/index-B8Cn465c.js":1,"/assets/index-B9ifFDqZ.js":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BfYpw8_6.js":1,"/assets/index-Bnnd9sE5.js":1,"/assets/index-Bv0xMYjR.css":1,"/assets/index-C3yF1CKp.js":1,"/assets/index-C4Tcui83.js":1,"/assets/index-C8_A3dFK.js":1,"/assets/index-CABQl5d1.js":1,"/assets/index-CkndBF98.js":1,"/assets/index-Crd_0La-.js":1,"/assets/index-D-V_w71Q.js":1,"/assets/index-D-ZSLd7r.js":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-SK6vL6rX.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-abGKIbzp.js":1,"/assets/index-bjm9LI8X.js":1,"/assets/index-gJGQJOop.js":1,"/assets/index-gK6jB4rl.css":1,"/assets/index-jyBaccu9.js":1,"/assets/index-qXf-zZZX.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-JXzI0NVG.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-myEkdCoR.js":1,"/assets/invite-BonxPlie.css":1,"/assets/invite-CZ6c8qL_.js":1,"/assets/invite-Dl6MFZfI.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/ios-register-CdfVpoSw.js":1,"/assets/journey-BmBTwIvq.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/login-C7MDDvzP.js":1,"/assets/login-LcHp3imK.css":1,"/assets/managed-BWCMWAjE.js":1,"/assets/manager-D8sWZnQF.js":1,"/assets/manager-DB5zGuG1.css":1,"/assets/member-banner-BUybM4Gb.js":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/membership-CcgLW6_y.js":1,"/assets/membership-DqIR2GoM.js":1,"/assets/monitor-5Ie0GleO.css":1,"/assets/monitor-BRehOz6G.js":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-fhwGW5bc.js":1,"/assets/myplan-CUGSbSnm.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/node-BLg-zZbk.js":1,"/assets/node-group-BWhfMSmw.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-imB5FBhS.js":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/node-list-CQYfgihw.js":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-YRSDkXff.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-Dt1SleIC.css":1,"/assets/order-confirm-CAnPAmFM.js":1,"/assets/order-confirm-Ck6mllOl.css":1,"/assets/order-q_HP-Le9.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/orderCalculator-NKyZFT5y.js":1,"/assets/page-hero-DInUGE0R.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment-B_QvSbDK.js":1,"/assets/payment.vue_vue_type_script_setup_true_lang-DEUKKx1-.js":1,"/assets/pictures-CbhqH2Mg.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-benefits-D43MUiRi.js":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-group-note-BZ0w1ta0.js":1,"/assets/platform-Btr3Phc0.js":1,"/assets/policy-simulation-DY_v8rS9.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-DSd2BUf7.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-2qFUYlkR.js":1,"/assets/record-C5IdOxcu.js":1,"/assets/record-Wykj1LFn.css":1,"/assets/records-header-BnaiLWsa.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/redeem-B4c-5HMT.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-QfaJLMp9.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-Dj1ncX1d.js":1,"/assets/responsiveObserve-D6tSn17Y.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/routing-DzRIzst1.js":1,"/assets/search-tool-DO4uFSP0.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/security-ll90uKsc.js":1,"/assets/server-CHdfcoTc.js":1,"/assets/server-D0kcd8Lo.css":1,"/assets/server-P5sinT2H.js":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-Boxi2ymq.js":1,"/assets/settings-nav-DyjqkUTA.js":1,"/assets/shadowrocket-iBbns0ul.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-BHTSlFph.js":1,"/assets/shop-DZWrVxlh.js":1,"/assets/shop-QNKcpDqq.js":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/singbox-CiVlajKz.js":1,"/assets/smooth-height-BeUtNiJC.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/stash-JBBGGFzX.js":1,"/assets/step-container-C5A9VuTV.css":1,"/assets/step-container-i4GrC7YH.js":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-DVxJKZlz.js":1,"/assets/structure-D2A0xmC0.js":1,"/assets/sublog-BH8eoj-X.js":1,"/assets/subscription-manager-BnHXZtO3.css":1,"/assets/subscription-manager-CyVbVqNG.js":1,"/assets/subscription-purchase-BuO3Xb_H.css":1,"/assets/subscription-purchase-CytphpPR.js":1,"/assets/subscription-status-ChJZfRYS.js":1,"/assets/subscriptions-DMVnoHLH.js":1,"/assets/support-B9XlwBXv.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/support-launcher-zAGO5m6H.js":1,"/assets/terms-service-DtWtF_Ov.js":1,"/assets/third-part-FvLM_9Dl.js":1,"/assets/tools-DAUQRVnT.js":1,"/assets/transport-CqCE6tjM.js":1,"/assets/troubleshoot-Df7yLrSY.js":1,"/assets/troubleshoot-KFPMZw7I.css":1,"/assets/tutorial-C1e62qeG.js":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-jR6ch_Gz.js":1,"/assets/tutorial-w8C5EfFr.css":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/unlock-test-link-CBKmctyi.js":1,"/assets/usage-BvngPM2n.js":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/usage-reports-CGG2PQZ3.js":1,"/assets/use-faq-8HbkB0O9.js":1,"/assets/useFlexGapSupport-DZXpqlqo.js":1,"/assets/useRefs-DDaK5z0S.js":1,"/assets/user-BPUouYFb.js":1,"/assets/user-CG3YZJOT.css":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-CcT2EhPJ.js":1,"/assets/user-o0xb23Ow.js":1,"/assets/user-records-BFtEZcKq.js":1,"/assets/user-records-DKgUFudS.css":1,"/assets/v2rayN-BAvJs0O_.js":1,"/assets/wallet-B2miwMy1.css":1,"/assets/wallet-DxC0oSF1.js":1,"/assets/withdraw-BW2Vt-uN.js":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-CXM9b4qX.js":1,"/assets/withdraw-FjEra17N.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-B2mHSO5x.js":1}};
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
