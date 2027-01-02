// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-B4NIpFAZ.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-Deq7B42Q.js":1,"/assets/404-DGeayeWC.js":1,"/assets/500-BYvQTACz.js":1,"/assets/AiBrief-Bmb4q6my.js":1,"/assets/AiBrief-x19mxzfW.css":1,"/assets/AiSettings-DH-PKayb.js":1,"/assets/AiSettings-DuJEG9zz.css":1,"/assets/Col-Cr_Nu5Kr.js":1,"/assets/Flclash-CnA_Q3ZK.js":1,"/assets/HoursSettings-9mBL8jPO.css":1,"/assets/HoursSettings-DdjKSsKI.js":1,"/assets/InsightsPanel-CT19DqHW.css":1,"/assets/InsightsPanel-CTi5dXAq.js":1,"/assets/LeftOutlined-D1QYPvfI.js":1,"/assets/MobileDesk-0pD6J69q.css":1,"/assets/MobileDesk-CpO3DNXr.js":1,"/assets/NeedInput-CGpC67Mi.js":1,"/assets/NeedInput-DSCaQ5B5.css":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhoneAccount-X1N5hDrU.js":1,"/assets/PhonePhoto-C2YLx-ss.js":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/PhraseSettings-CdbHNabT.css":1,"/assets/PhraseSettings-Vu33TnnS.js":1,"/assets/Portal-DCBCHctp.css":1,"/assets/Portal-DEp2pt9W.js":1,"/assets/PushSettings-RqCBwOw5.css":1,"/assets/PushSettings-WBPBkkCd.js":1,"/assets/ReceptionRules-BGEHtPfg.js":1,"/assets/ReceptionRules-C2_diUOz.css":1,"/assets/ReplyMaterials-D_Ifk1Ub.js":1,"/assets/ReplyMaterials-O6Sda6H8.css":1,"/assets/SupportSettings-CELuB9qI.js":1,"/assets/SupportSettings-CxmVfZMQ.css":1,"/assets/SwapOutlined-CAriZcsb.js":1,"/assets/WorkDialog-DDDJYByz.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/Workbench-CeaGxb41.js":1,"/assets/Workbench-UnUurqnB.css":1,"/assets/WritingHelp-DUUnWb4h.css":1,"/assets/WritingHelp-DthC23Hh.js":1,"/assets/_baseAssignValue-BvNQ5dBA.js":1,"/assets/_configurable-GhCgya6k.js":1,"/assets/_url_-BIbgifPC.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/account-BlqCg26T.js":1,"/assets/account-BtB5gaAE.js":1,"/assets/action-guide-BnEr8wTv.js":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/activity-COZ5zLIV.css":1,"/assets/activity-L0azBudc.js":1,"/assets/addon-fit-Cvigb1NX.js":1,"/assets/admin-chip-BUTD5P-w.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-AjUZCRSk.js":1,"/assets/admin-page-header-Bzm9v8ZJ.css":1,"/assets/admin-page-header-DMRo-XbL.js":1,"/assets/ai-CvpUccIB.js":1,"/assets/ai-DwL6QjD5.css":1,"/assets/analysis-BOYtQ4CU.js":1,"/assets/analysis-C7FF1n1j.css":1,"/assets/announ-B4XrgcOb.js":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-BPbL_C2O.css":1,"/assets/announ-Dd2_J-93.js":1,"/assets/api-WzEJqunQ.js":1,"/assets/authenticator-setup-BexiTaVx.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-Dr3obuS2.js":1,"/assets/billing-CMwXNYNh.js":1,"/assets/bought-CqmaHy8z.js":1,"/assets/bought-DRpVezRa.css":1,"/assets/bought-DZYHLM2Y.js":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-CUXvqXps.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-BcydFMpc.js":1,"/assets/clash_meta_for_android-F3QKhXfg.js":1,"/assets/clash_mi-rKXkBAnd.js":1,"/assets/clash_nyanpasu-BB02kA7P.js":1,"/assets/clash_party-PFVtRRzD.js":1,"/assets/clash_verge_rev-BBgaqeYW.js":1,"/assets/client-CtmbL9IP.js":1,"/assets/client-DziWpOlo.css":1,"/assets/code-CXmmat1h.js":1,"/assets/code-DZ51pJaB.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-DonipdMn.js":1,"/assets/coupon-LMPv9uq5.js":1,"/assets/coupon-claim-modal-Dx_ynkcn.js":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-format-BPCFNFAe.js":1,"/assets/dayjs-DMklTWTt.js":1,"/assets/de-de-Upq4TQgR.js":1,"/assets/debounce-DhFfvP9B.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/direct-zv_8Wc_R.js":1,"/assets/dns-profiles-C_bqFdb-.js":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/download-BKpaZarq.js":1,"/assets/editor-BBiP2Vqk.js":1,"/assets/editor-DKearfXQ.css":1,"/assets/en-us-XNxUOmmD.js":1,"/assets/event-DpOD16w6.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-CB87--NY.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-CIo16NQv.js":1,"/assets/faq-DDF60k1M.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-TdYpAuqM.js":1,"/assets/formatting-fji4qWBN.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-DCkyv6fq.js":1,"/assets/global-menu-BiBiJKeL.css":1,"/assets/global-menu-lqpHKFe4.js":1,"/assets/hasIn-CduGOF6o.js":1,"/assets/help-header.vue_vue_type_script_setup_true_lang-FKtQVqhm.js":1,"/assets/help-links-B9N6hDJp.css":1,"/assets/help-links-DZ-YOCOM.js":1,"/assets/home-44lMJkXi.js":1,"/assets/home-JKEcYDEG.css":1,"/assets/i18n-runtime-X5k0Oj1n.js":1,"/assets/import-guide-BhaHcMxl.js":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/index-7n97xKwx.js":1,"/assets/index-B4gzKILT.js":1,"/assets/index-B58lHn8W.js":1,"/assets/index-BIZ0LAjy.js":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BavIYHmV.js":1,"/assets/index-BcjOHZUh.css":1,"/assets/index-BioX0PwZ.js":1,"/assets/index-C2CWYrft.js":1,"/assets/index-C2UlwXrf.css":1,"/assets/index-CADih2q0.js":1,"/assets/index-CGcrejgY.js":1,"/assets/index-CIErjvrf.js":1,"/assets/index-COi08OQm.js":1,"/assets/index-CbNYzbwb.js":1,"/assets/index-Cml_PmH-.js":1,"/assets/index-CmxdHmcf.js":1,"/assets/index-CyVtwYBZ.js":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-DTDwvhpO.js":1,"/assets/index-E3Y4OgW5.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-cSgLIgih.js":1,"/assets/index-xj55Vn2X.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-ARAslGlR.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-DB-tuGv5.js":1,"/assets/invite-CwFDe_6K.css":1,"/assets/invite-DSPGLnqa.js":1,"/assets/invite-bsqJgZWk.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/ios-register-DAPYVmYb.js":1,"/assets/ja-jp-CSdno0nG.js":1,"/assets/journey-BwDku6a4.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/ko-kr-q4P-x3t7.js":1,"/assets/login-BpWulEG9.js":1,"/assets/login-DhwAmAm5.css":1,"/assets/managed-C0Z01Zap.js":1,"/assets/manager-CIq3UpVC.css":1,"/assets/manager-Da0fQWRE.js":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/member-banner-mex5M7cD.js":1,"/assets/membership-85xmhO75.js":1,"/assets/membership-DngjVDGb.js":1,"/assets/monitor-DkxkOfz7.js":1,"/assets/monitor-DqDlDAPZ.css":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-DHR-TGqL.js":1,"/assets/myplan-2z0knmcK.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/node-8kh2uXjk.js":1,"/assets/node-Bt2JNv8s.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-group-DLT_XV0S.js":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/node-list-Cm7eVajn.js":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-Dw5I1xcO.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-BkrfxAJa.css":1,"/assets/order-confirm-CBA1vpuX.js":1,"/assets/order-confirm-DCC5ar45.css":1,"/assets/order-r9GwVU1y.js":1,"/assets/orderCalculator-CSaVkeok.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/page-feedback-CYTBp6jj.css":1,"/assets/page-feedback-Cwyu8okO.js":1,"/assets/page-hero-C4etg84D.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment-BgEg8X2D.js":1,"/assets/payment.vue_vue_type_script_setup_true_lang-BQtpoVj8.js":1,"/assets/pictures-E01Rqidv.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-benefits-DQjXuBqJ.js":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-group-note-BHhTMxWj.js":1,"/assets/plan-recommend-BvcQtzD6.js":1,"/assets/plan-recommend-uct46WbK.css":1,"/assets/platform-xi982BND.js":1,"/assets/policy-simulation-BN_PC_Ci.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-BSFpTseX.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-DYFBx46Q.js":1,"/assets/record-COCsLwjr.css":1,"/assets/record-smcsfcod.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/records-header-Dzs8YLWV.js":1,"/assets/redeem-D9iepDEu.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-bIGXTwkM.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-BoN3lJ1X.js":1,"/assets/responsiveObserve-edonqOF3.js":1,"/assets/routing-C1QJgB2D.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/search-tool-BYzkjt_v.js":1,"/assets/security-CrqAxOZO.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/server-CtBrfAzZ.js":1,"/assets/server-D0kcd8Lo.css":1,"/assets/server-d8HPpIbp.js":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-Bibjkfqf.js":1,"/assets/settings-nav-BnjYvUaq.js":1,"/assets/shadowrocket-D5A1dF5q.js":1,"/assets/shop-4xaQCSJz.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-BHx6G8wK.js":1,"/assets/shop-C3irLVfz.js":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/singbox-BiNMA3Fd.js":1,"/assets/smooth-height-AIz79Sbw.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/stash-DMLsMRM3.js":1,"/assets/step-container-CmaSPfBr.js":1,"/assets/step-container-D1aHTNNu.css":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-D5TJ5EAO.js":1,"/assets/structure-N9i_HCGG.js":1,"/assets/sublog-BE0_LuiO.js":1,"/assets/subscription-manager-BBciLVU7.css":1,"/assets/subscription-manager-BO2BqR6j.js":1,"/assets/subscription-purchase-BSDWwvSg.css":1,"/assets/subscription-purchase-qaVm4Im5.js":1,"/assets/subscription-status-BPzoLFvx.js":1,"/assets/subscriptions-usujV3iJ.js":1,"/assets/support-Blfqf29f.js":1,"/assets/support-launcher-D61eaYAs.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/terms-service-DEHspPBz.js":1,"/assets/third-part-Dv45JeCX.js":1,"/assets/transport-CsZqUjy4.js":1,"/assets/troubleshoot-BWshDE0T.css":1,"/assets/troubleshoot-Cx9Qvo1W.js":1,"/assets/tutorial-B_jAqje0.css":1,"/assets/tutorial-CHDRlVsI.js":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-spLJGd-D.js":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/unlock-test-link-Clu05vmL.js":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-DeqzIpXS.js":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/usage-reports-n0ewGIjO.js":1,"/assets/use-faq-DEVhHPyM.js":1,"/assets/useFlexGapSupport-VbiHZR3L.js":1,"/assets/useRefs-Da0uJzm1.js":1,"/assets/user-DA5zvV1f.js":1,"/assets/user-iVOpvKKK.css":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-D8jIcEa_.js":1,"/assets/user-records-0XCky38f.css":1,"/assets/user-records-bFndkw1z.js":1,"/assets/v2rayN-CEEC2NZA.js":1,"/assets/vue-runtime-C-IE2ABA.js":1,"/assets/wallet-BoZra7aX.js":1,"/assets/wallet-dsTHmKP1.css":1,"/assets/watermark-ooIvQxlY.js":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-CtrZdlc-.js":1,"/assets/withdraw-Cv112akr.js":1,"/assets/withdraw-Cyhz4M95.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-CeiQqUTU.js":1}};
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
