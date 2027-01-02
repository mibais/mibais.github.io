// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-CKiB6Lbs.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-DXSA3s0M.js":1,"/assets/404-ZDSRMjU4.js":1,"/assets/500-838fRoJt.js":1,"/assets/AdminAssistant-Bqzzd5Uc.css":1,"/assets/AdminAssistant-DeNXXCHH.js":1,"/assets/AiBrief-DImvnc3o.js":1,"/assets/AiBrief-x19mxzfW.css":1,"/assets/AiSettings-DuJEG9zz.css":1,"/assets/AiSettings-TLBr8Ue8.js":1,"/assets/Col-CvJOjk6b.js":1,"/assets/Flclash-B2_PVl57.js":1,"/assets/HoursSettings-9mBL8jPO.css":1,"/assets/HoursSettings-Cvi3-ioB.js":1,"/assets/InsightsPanel-CT19DqHW.css":1,"/assets/InsightsPanel-arC6cCnr.js":1,"/assets/LeftOutlined-DySNo5g9.js":1,"/assets/MobileDesk-CAYtaNRe.js":1,"/assets/MobileDesk-CymHAMU9.css":1,"/assets/NeedInput-Bn-h7NkN.js":1,"/assets/NeedInput-DSCaQ5B5.css":1,"/assets/PhoneAccount-BTITocnw.js":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/PhonePhoto-SykQAPSO.js":1,"/assets/PhraseSettings-CdbHNabT.css":1,"/assets/PhraseSettings-CyQp8Ryf.js":1,"/assets/Portal-bpm4bxbw.js":1,"/assets/Portal-gmjvX8dm.css":1,"/assets/PushSettings-RqCBwOw5.css":1,"/assets/PushSettings-jZWRUPlD.js":1,"/assets/ReceptionRules-C2_diUOz.css":1,"/assets/ReceptionRules-IFYZy4c4.js":1,"/assets/ReplyMaterials-BT4Kg8N4.js":1,"/assets/ReplyMaterials-Cmp0vQaA.css":1,"/assets/SupportSettings-CdLCN-YQ.js":1,"/assets/SupportSettings-CxmVfZMQ.css":1,"/assets/SwapOutlined-Blj5A2D9.js":1,"/assets/WorkDialog-B8WMJUmx.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/Workbench-UnUurqnB.css":1,"/assets/Workbench-WpwYE4ro.js":1,"/assets/WritingHelp-BVTBNGE5.js":1,"/assets/WritingHelp-DUUnWb4h.css":1,"/assets/_baseAssignValue-B6G3AWXI.js":1,"/assets/_configurable-GhCgya6k.js":1,"/assets/_url_-BIbgifPC.js":1,"/assets/account-B2cnU7uY.js":1,"/assets/account-B4jUuJn8.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/action-guide-W2TbOtuy.js":1,"/assets/activity-D5w5TpH4.js":1,"/assets/activity-yxQks7FP.css":1,"/assets/addon-fit-DvqS0MKo.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-chip-gybkxMxZ.js":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-CiZ1trTJ.js":1,"/assets/admin-page-header-Bzm9v8ZJ.css":1,"/assets/admin-page-header-TSrxG7WS.js":1,"/assets/ai-B_Y_rqt4.css":1,"/assets/ai-XZsUZk0E.js":1,"/assets/analysis-1lAXZa50.js":1,"/assets/analysis-BvG9m8BL.css":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-B8cAdNvR.js":1,"/assets/announ-B941_KZh.js":1,"/assets/announ-BPbL_C2O.css":1,"/assets/api-CS-j6IDs.js":1,"/assets/authenticator-setup-DRF9MAQZ.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-BVGhY0sd.js":1,"/assets/billing-Unwc3Rys.js":1,"/assets/bought-BFqV2hW0.js":1,"/assets/bought-C-jXuXrH.js":1,"/assets/bought-DRpVezRa.css":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-DjVWBR0Z.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-BGMGOVlO.js":1,"/assets/clash_meta_for_android-BzL-igVs.js":1,"/assets/clash_mi-Cbek6CFC.js":1,"/assets/clash_nyanpasu-CE3VYOrE.js":1,"/assets/clash_party-Cqc_hG5_.js":1,"/assets/clash_verge_rev-CoVrbSHb.js":1,"/assets/client-BVu-u7ux.js":1,"/assets/client-DziWpOlo.css":1,"/assets/code-B3KVKSSQ.js":1,"/assets/code-Daam2s_1.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-Cmd3gopQ.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-DegPu_0v.js":1,"/assets/coupon-claim-modal-B556i3Eu.js":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-format-BbSfT-WK.js":1,"/assets/dayjs-CRuJcoE6.js":1,"/assets/de-de-Upq4TQgR.js":1,"/assets/debounce-DowyJCcx.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/direct-DH5YHuM0.js":1,"/assets/discovery-CDjEpcU3.js":1,"/assets/dns-profiles-CIxp-FXf.js":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/download-BAQVqKAa.js":1,"/assets/editor-By53NNtp.js":1,"/assets/editor-DKearfXQ.css":1,"/assets/en-us-XNxUOmmD.js":1,"/assets/event-Dq-BWMdX.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-DNNeT55m.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-CQR9oPOM.js":1,"/assets/faq-D6QxH-dK.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-7F8P6P0v.js":1,"/assets/formatting-CC_nAWRh.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-BJGMfNzs.js":1,"/assets/global-menu-BD9i7fYj.js":1,"/assets/global-menu-BiBiJKeL.css":1,"/assets/hasIn-C1l2R_xJ.js":1,"/assets/help-header.vue_vue_type_script_setup_true_lang-IIddscNT.js":1,"/assets/help-links-B9N6hDJp.css":1,"/assets/help-links-DPTeIWY0.js":1,"/assets/home-JKEcYDEG.css":1,"/assets/home-iHCFvBLu.js":1,"/assets/i18n-runtime-X5k0Oj1n.js":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/import-guide-Het7ENsa.js":1,"/assets/index-BZgS1Wtb.js":1,"/assets/index-BZlPx6le.css":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BcjOHZUh.css":1,"/assets/index-Bj9H8LrS.js":1,"/assets/index-BjmBIeda.js":1,"/assets/index-Bx721nkb.js":1,"/assets/index-CG7rg4dL.js":1,"/assets/index-CPmE9Y-u.js":1,"/assets/index-CjL4Uarh.js":1,"/assets/index-Cp7gw_OL.js":1,"/assets/index-CqyUn3Wh.js":1,"/assets/index-D7XuJtU0.js":1,"/assets/index-DCgWuqDU.js":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-DIe1Ayes.js":1,"/assets/index-DVWQgZDi.js":1,"/assets/index-DYu1AgK4.js":1,"/assets/index-DoSaRv6n.js":1,"/assets/index-GUJ1IQ__.js":1,"/assets/index-TkkQW7Oq.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-YQkyeLJl.js":1,"/assets/index-bZxASeIF.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-CBXUF283.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-uFtm4X1U.js":1,"/assets/invite-BHeGKdMU.js":1,"/assets/invite-CwFDe_6K.css":1,"/assets/invite-_-swJYcP.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/ios-register-DHDGuRTQ.js":1,"/assets/ja-jp-CSdno0nG.js":1,"/assets/journey-Cc21RT1X.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/ko-kr-q4P-x3t7.js":1,"/assets/login-C8q7kuM9.css":1,"/assets/login-lG2e_RJz.js":1,"/assets/managed-QXa2NDPP.js":1,"/assets/manager-B6DT0Av-.js":1,"/assets/manager-CIq3UpVC.css":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/member-banner-e_pzbavZ.js":1,"/assets/membership-BQn9haZY.js":1,"/assets/membership-DCgg9vJl.js":1,"/assets/monitor-Cgn7Oe3B.js":1,"/assets/monitor-DqDlDAPZ.css":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-CO1wFIYM.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/myplan-YclElp8T.js":1,"/assets/node-C8MxYhRD.js":1,"/assets/node-DI7y5jM1.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-group-Dp6uvYZY.js":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/node-list-DFrOZzRP.js":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-DoiWmbYu.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-B5E7VI2C.js":1,"/assets/order-BkrfxAJa.css":1,"/assets/order-confirm-CuCGQ2E7.js":1,"/assets/order-confirm-DCC5ar45.css":1,"/assets/orderCalculator-CCzLqMEF.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/page-feedback-CEWPl_-m.js":1,"/assets/page-feedback-CYTBp6jj.css":1,"/assets/page-hero-CyJetyCa.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment-B2EdUglP.js":1,"/assets/payment.vue_vue_type_script_setup_true_lang-BD-caSW9.js":1,"/assets/pictures-BNfKBVEM.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-benefits-DossXbOx.js":1,"/assets/plan-group-note-B0ouUFfV.js":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-recommend-DjU9c5Bi.js":1,"/assets/plan-recommend-uct46WbK.css":1,"/assets/platform-DfoxU9iG.js":1,"/assets/policy-simulation-CS13-j3H.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-C2jlLpw5.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-CggUTdU4.js":1,"/assets/record-CKdp2pp1.js":1,"/assets/record-COCsLwjr.css":1,"/assets/records-header-CgdCToI7.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/redeem-Dv5ZhIUB.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-DMQPAw0g.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-DHikEoXQ.js":1,"/assets/responsiveObserve-DH-XggbE.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/routing-EYFoOfWp.js":1,"/assets/search-tool-BtLtme9O.js":1,"/assets/security-B-lMxo8p.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/server-BMk57oJC.js":1,"/assets/server-D0kcd8Lo.css":1,"/assets/server-Nfduy8JN.js":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-Bibjkfqf.js":1,"/assets/settings-nav-BnjYvUaq.js":1,"/assets/shadowrocket-Ya2rLQZN.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-CeIwbZ4L.js":1,"/assets/shop-D2XrLooj.js":1,"/assets/shop-D_C4rWcB.js":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/singbox-D-BXBPYH.js":1,"/assets/smooth-height-BfYC7FkS.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/stash-BqU4dO9y.js":1,"/assets/step-container-CRUdbgxh.js":1,"/assets/step-container-D1aHTNNu.css":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-DecuiPJP.js":1,"/assets/structure-XqRfBg2g.js":1,"/assets/sublog-RY1YkQ9w.js":1,"/assets/subscription-manager-BvIq-T9f.js":1,"/assets/subscription-manager-CMANxocK.css":1,"/assets/subscription-purchase-BSDWwvSg.css":1,"/assets/subscription-purchase-BX1-d8jq.js":1,"/assets/subscription-status-BPzoLFvx.js":1,"/assets/subscriptions-DCzGgbr3.js":1,"/assets/support-STh0GQv3.js":1,"/assets/support-launcher-BdHqma6I.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/terms-service-BvZexbDe.js":1,"/assets/third-part-D97I-cKp.js":1,"/assets/transport-zgbbug5y.js":1,"/assets/troubleshoot-BWshDE0T.css":1,"/assets/troubleshoot-DlEfosKR.js":1,"/assets/tutorial-B_jAqje0.css":1,"/assets/tutorial-BxTkzDa5.js":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-S3wnoMsG.js":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-BOM8lKUj.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/usage-Bj0ygGGW.js":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/usage-reports-Cq2E-zXK.js":1,"/assets/use-faq-oqni8CV-.js":1,"/assets/useFlexGapSupport-KWFXw7eo.js":1,"/assets/useRefs-Da0uJzm1.js":1,"/assets/user-iVOpvKKK.css":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-r94juLx9.js":1,"/assets/user-records-NCdHMaPb.js":1,"/assets/user-records-YReXYqA9.css":1,"/assets/user-zTznU2_g.js":1,"/assets/v2rayN-KgG5euDb.js":1,"/assets/vue-runtime-C-IE2ABA.js":1,"/assets/wallet-B1-8tww9.js":1,"/assets/wallet-dsTHmKP1.css":1,"/assets/watermark-Kl8sA4iI.js":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-COOR2CY4.js":1,"/assets/withdraw-Cu4Q92tn.js":1,"/assets/withdraw-VivJaaoW.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-DzcKWOtE.js":1}};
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
function briefDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
}
self.addEventListener('push', event => {
  let payload = {};
  try { payload = event.data?.json() || {}; } catch { /* show a generic notification */ }
  const day = briefDate(payload.brief);
  if (day) {
    event.waitUntil(self.registration.showNotification('米白云 · 经营简报', {
      body: day.slice(5).replace('-', ' 月 ') + ' 日简报已生成，点击查看。',
      tag: 'brief-' + day, icon: '/apple-touch-icon.png', badge: '/favicon.png', data: { brief: day }
    }));
    return;
  }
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
  const brief = briefDate(event.notification.data?.brief);
  const target = new URL(brief ? '/admin/analysis' : '/admin/support', self.location.origin);
  if (brief) target.searchParams.set('brief', brief);
  else if (Number.isSafeInteger(id) && id > 0) target.searchParams.set('conversation', String(id));
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const desks = await Promise.all(windows.filter(tab => new URL(tab.url).origin === target.origin).map(findDesk));
    const existing = desks.find(Boolean);
    if (!existing) return self.clients.openWindow(target.href);
    existing.postMessage(brief ? { type: 'support-brief', brief } : { type: 'support-open', id });
    return existing.focus();
  })());
});
