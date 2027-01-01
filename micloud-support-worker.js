// Panel sends only the detail allowed for this device. Never persist text in notification data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
// Filled by verify-panel-support-package from this build only. No HTML, API or user uploads.
const releaseAssets = {"build":"index-CvIr36jn.js","origin":"https://micloud.mebi.me:8012","files":{"/assets/403-Cw-u5epR.js":1,"/assets/404-BRFgWN6i.js":1,"/assets/500-Dgh67uH7.js":1,"/assets/Col-DTFLdJw1.js":1,"/assets/Flclash-hMcC8D_E.js":1,"/assets/InsightsPanel-CT99JrGc.js":1,"/assets/InsightsPanel-DbmRF3G-.css":1,"/assets/LeftOutlined-DyoLmEYD.js":1,"/assets/MobileDesk-C82YCFYI.css":1,"/assets/MobileDesk-Cer5oUs9.js":1,"/assets/PhoneAccount-C3_c3Lus.js":1,"/assets/PhoneAccount-DihOVgdB.css":1,"/assets/PhonePhoto-B6m2jows.js":1,"/assets/PhonePhoto-DJdnXOp-.css":1,"/assets/Portal-1WKjsDtU.js":1,"/assets/Portal-DCBCHctp.css":1,"/assets/PushSettings-CQvWu1qS.js":1,"/assets/PushSettings-Do2AoWIz.css":1,"/assets/SupportSettings-DoPOVSXr.css":1,"/assets/SupportSettings-Jo-9VQ1k.js":1,"/assets/SwapOutlined-CJ2_m2bU.js":1,"/assets/WorkDialog-Cz9oYTKU.js":1,"/assets/WorkDialog-DjDG2uX5.css":1,"/assets/Workbench-Cux74Nm_.js":1,"/assets/Workbench-DpB2-lhB.css":1,"/assets/_baseAssignValue-6QgadESy.js":1,"/assets/_url_-MiBYu0Zj.js":1,"/assets/account-Bjd2iMLU.css":1,"/assets/account-BkngXfxy.js":1,"/assets/account-C4UYbAQD.js":1,"/assets/action-guide-BCuDmbcy.js":1,"/assets/action-guide-DfPMrT5K.css":1,"/assets/activity-BJHoMRQW.js":1,"/assets/activity-CpGS7uZk.css":1,"/assets/addon-fit-BRvsZ4i0.js":1,"/assets/admin-chip-BtDemhOu.css":1,"/assets/admin-chip-CM3y2xrD.js":1,"/assets/admin-kpi-strip.vue_vue_type_script_setup_true_lang-wWNZlFxY.js":1,"/assets/admin-page-header-BOIglrPe.js":1,"/assets/admin-page-header-Bzm9v8ZJ.css":1,"/assets/analysis-DHcWnCMM.js":1,"/assets/analysis-PaTNkvfp.css":1,"/assets/announ-B6yOEW3F.css":1,"/assets/announ-BS9FRy1v.js":1,"/assets/announ-BgWPQl4N.js":1,"/assets/announ-DHoNQI54.css":1,"/assets/api-BvMIWzkf.js":1,"/assets/authenticator-setup-3Xs8UBZt.js":1,"/assets/authenticator-setup-DbDy-2C3.css":1,"/assets/auto_renew-Ccn_C74R.css":1,"/assets/auto_renew.vue_vue_type_script_setup_true_lang-DVFBvKUI.js":1,"/assets/billing-DbvmZlXt.js":1,"/assets/bought-CN9ctcGE.js":1,"/assets/bought-DNl5JEDt.js":1,"/assets/bought-DRpVezRa.css":1,"/assets/bought-dX3FRmZj.js":1,"/assets/button-select.vue_vue_type_script_setup_true_lang-21xdsPN0.js":1,"/assets/catalog-Q3ZVfrqv.js":1,"/assets/clashX_meta-clGcs4Rm.js":1,"/assets/clash_meta_for_android-DeBHai44.js":1,"/assets/clash_mi-XB03VFyE.js":1,"/assets/clash_nyanpasu-zCGRlqPx.js":1,"/assets/clash_party-B0cO7_im.js":1,"/assets/clash_verge_rev-gjHvpG7O.js":1,"/assets/client-DziWpOlo.css":1,"/assets/client-yJTEFc8V.js":1,"/assets/code-By-r6mv2.js":1,"/assets/code-DcXneeMQ.js":1,"/assets/constant-CTSw_3Yi.js":1,"/assets/coupon-C_wAjbnh.js":1,"/assets/coupon-Cw5xRZja.css":1,"/assets/coupon-claim-modal-Bgm7X3Nc.js":1,"/assets/coupon-claim-modal-NxSVmQG2.css":1,"/assets/coupon-format-BRwsgvXx.js":1,"/assets/coupon-o0izEXTQ.js":1,"/assets/dayjs-BWTT3hlF.js":1,"/assets/debounce-bjOZt2LD.js":1,"/assets/direct-BdwqLuXS.css":1,"/assets/direct-XJ4LdbRR.js":1,"/assets/dns-profiles-Bn8zvfwT.js":1,"/assets/dns-profiles-CeILfGVL.css":1,"/assets/download-BWMHooKS.js":1,"/assets/editor-CotT9Vn4.js":1,"/assets/editor-CuQN5OB2.css":1,"/assets/event-Bywdt-J8.js":1,"/assets/exception-base.vue_vue_type_script_setup_true_lang-C2GLDt8U.js":1,"/assets/faq-B_sLQ41k.css":1,"/assets/faq-BtOuKgAT.js":1,"/assets/faq-CCLWvfgP.js":1,"/assets/flight-9ey_iePa.js":1,"/assets/form-YVlk_YGP.js":1,"/assets/gift-panel-B2Yf8A8a.css":1,"/assets/gift-panel-DfKPvOPo.js":1,"/assets/global-menu-BiBiJKeL.css":1,"/assets/global-menu-D1IRc0E5.js":1,"/assets/hasIn-U9Vz6ZU0.js":1,"/assets/help-header.vue_vue_type_script_setup_true_lang-CPOS0T70.js":1,"/assets/help-links-B9N6hDJp.css":1,"/assets/help-links-Dsupl9aH.js":1,"/assets/home-B7QwVMlJ.css":1,"/assets/home-BD1azMM3.js":1,"/assets/import-guide-C9QmgDdp.css":1,"/assets/import-guide-DL1ULEa6.js":1,"/assets/index-BCKHK339.js":1,"/assets/index-BU1EtWKc.js":1,"/assets/index-BWc1yxS_.js":1,"/assets/index-BarjWSq7.css":1,"/assets/index-BjX5Vz7q.js":1,"/assets/index-Bpg0Ttjo.js":1,"/assets/index-Bv0xMYjR.css":1,"/assets/index-C-xEd0lb.js":1,"/assets/index-CP09BFVc.js":1,"/assets/index-CfTaz1wQ.js":1,"/assets/index-CyurM23q.js":1,"/assets/index-D09AlchG.js":1,"/assets/index-DH9EJGi6.css":1,"/assets/index-DX5he30q.js":1,"/assets/index-DaCKw9ut.js":1,"/assets/index-DaI8TYK3.js":1,"/assets/index-Dc8NlrXQ.js":1,"/assets/index-DhJzuSDx.js":1,"/assets/index-DiN9XDqY.js":1,"/assets/index-PdtVowJA.js":1,"/assets/index-WsPCWbi1.css":1,"/assets/index-_h2pIllg.js":1,"/assets/index-klXaeuyx.js":1,"/assets/index-rN8uBViD.css":1,"/assets/index-uEsqP14N.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-Bq53IRcp.js":1,"/assets/index.vue_vue_type_script_setup_true_lang-CeHdi9wi.js":1,"/assets/invite-BGSB_apW.js":1,"/assets/invite-Cc5uONid.js":1,"/assets/invite-CwFDe_6K.css":1,"/assets/ios-register-Bg5zVQKH.js":1,"/assets/ios-register-Br41hJbB.css":1,"/assets/journey-QZYz37Y5.js":1,"/assets/jsonMode-Di8STHf5.css":1,"/assets/login-B-_XVgHx.js":1,"/assets/login-LcHp3imK.css":1,"/assets/managed-CBeeR0pj.js":1,"/assets/manager-DB5zGuG1.css":1,"/assets/manager-_KutRmFA.js":1,"/assets/member-banner-Ba1QDRsi.js":1,"/assets/member-banner-CSY1SYuO.css":1,"/assets/membership-CHcN4FXk.js":1,"/assets/membership-Cw29589Z.js":1,"/assets/monitor-5Ie0GleO.css":1,"/assets/monitor-CZa9o9DY.js":1,"/assets/mounted-nodes-drawer.vue_vue_type_script_setup_true_lang-zL_7Z1g0.js":1,"/assets/myplan-1n1YVOSX.js":1,"/assets/myplan-CqvY_DpD.css":1,"/assets/node-BnrDDqz4.js":1,"/assets/node-DPdaS43O.js":1,"/assets/node-group-BEWgrdoy.js":1,"/assets/node-group-Bajg_SuO.css":1,"/assets/node-list-Bcrya5oh.css":1,"/assets/node-list-DJ0J_ENJ.js":1,"/assets/oneXray-BnTZTy5x.css":1,"/assets/oneXray-sYzFXSsP.js":1,"/assets/operationUnit-vCu2co3e.js":1,"/assets/order-Dt1SleIC.css":1,"/assets/order-Gm3YS0k-.js":1,"/assets/order-confirm-CFuHi-mZ.js":1,"/assets/order-confirm-DCC5ar45.css":1,"/assets/orderCalculator-B2pxzAnV.js":1,"/assets/orderCalculator-DfkHgJpx.css":1,"/assets/page-feedback-576osL2_.js":1,"/assets/page-feedback-CYTBp6jj.css":1,"/assets/page-hero-Dez6QXwO.js":1,"/assets/page-hero-k0rWKY3w.css":1,"/assets/payment-3RREyS8a.js":1,"/assets/payment-7Xj9LIVU.css":1,"/assets/payment.vue_vue_type_script_setup_true_lang-DGywNxJi.js":1,"/assets/pictures-DgljK_m7.js":1,"/assets/plan-advice-DKbjmIlz.js":1,"/assets/plan-benefits-CLBWPP7J.js":1,"/assets/plan-benefits-CQTPGray.css":1,"/assets/plan-group-note-BFyG0QPO.css":1,"/assets/plan-group-note-DbI2DprE.js":1,"/assets/platform-CKTYdWfF.js":1,"/assets/policy-simulation-DWEImFA0.js":1,"/assets/policy-simulation-DfD1v_I_.css":1,"/assets/present-Cd22HE0y.js":1,"/assets/present-D_QkX_u9.css":1,"/assets/privacy-policy-B2fTByyE.js":1,"/assets/record-C5PE3XLJ.js":1,"/assets/record-COCsLwjr.css":1,"/assets/records-header-D99I7ny4.js":1,"/assets/records-header-DmAj0Alq.css":1,"/assets/redeem-D8XvPRue.js":1,"/assets/redeem-JEalEWHx.css":1,"/assets/referral-HCR1dB-u.js":1,"/assets/referral-uIKKGv2V.css":1,"/assets/refund-review-4mCK11QD.css":1,"/assets/refund-review-CGRYSMO-.js":1,"/assets/responsiveObserve-BWLEwioa.js":1,"/assets/routing-CYGLHGmd.css":1,"/assets/routing-fYB6J9cm.js":1,"/assets/search-tool-1LkveM22.js":1,"/assets/security-D6eKBsyA.css":1,"/assets/security-DU2v_jn_.js":1,"/assets/server-D0kcd8Lo.css":1,"/assets/server-DY5IGspz.js":1,"/assets/server-ZMTHOwEt.js":1,"/assets/setting-card-item.vue_vue_type_script_setup_true_lang-DsRSQzz3.js":1,"/assets/settings-nav-DyjqkUTA.js":1,"/assets/shadowrocket-C4lCmnIY.js":1,"/assets/shop-BBrd6NxK.css":1,"/assets/shop-D305VuDF.js":1,"/assets/shop-DwlZGVfw.js":1,"/assets/shop-XLqmziq6.js":1,"/assets/shop-id-CsQdae0A.js":1,"/assets/singbox-DuNi3a_A.js":1,"/assets/smooth-height-CFKqH9lH.js":1,"/assets/smooth-height-CLbdmdqm.css":1,"/assets/stash-BNjLYgfX.js":1,"/assets/step-container-D1aHTNNu.css":1,"/assets/step-container-J8EXJu77.js":1,"/assets/step-icon-D__j9ndI.js":1,"/assets/step-paragraph-BK1M8wqz.css":1,"/assets/step-paragraph-vkvwIquq.js":1,"/assets/structure-Dw-rwTAT.js":1,"/assets/sublog-B6hQLhu9.js":1,"/assets/subscription-manager-BBciLVU7.css":1,"/assets/subscription-manager-DWTH3SSI.js":1,"/assets/subscription-purchase-BSDWwvSg.css":1,"/assets/subscription-purchase-Dz3JJaJz.js":1,"/assets/subscription-status-BPzoLFvx.js":1,"/assets/subscriptions-BSAhumkX.js":1,"/assets/support-COAIKjAj.js":1,"/assets/support-launcher-BfCi963g.js":1,"/assets/support-launcher-DY4lLsOC.css":1,"/assets/terms-service-T9bPFVW7.js":1,"/assets/third-part-D-n9jiTW.js":1,"/assets/tools-DAUQRVnT.js":1,"/assets/transport-CrJnE_Pb.js":1,"/assets/troubleshoot-CWq-_LAJ.js":1,"/assets/troubleshoot-KFPMZw7I.css":1,"/assets/tutorial-Cqg7cqXN.js":1,"/assets/tutorial-DXuFdSeK.css":1,"/assets/tutorial-GlJ9ZBtV.js":1,"/assets/tutorial-w8C5EfFr.css":1,"/assets/ua-parser-CJe50pzb.js":1,"/assets/unlock-test-link-BxvOdnVM.css":1,"/assets/unlock-test-link-DZIgj0sT.js":1,"/assets/usage-CGCLVp9Z.css":1,"/assets/usage-Ik9KK-Xg.js":1,"/assets/usage-reports-B9_3Kq3a.js":1,"/assets/usage-reports-BcmK5Xrw.css":1,"/assets/use-faq-vdlKDnNa.js":1,"/assets/useFlexGapSupport-lpEGpWG5.js":1,"/assets/useRefs-DFJdYyru.js":1,"/assets/user-C7x4WvTa.js":1,"/assets/user-CG3YZJOT.css":1,"/assets/user-Dyh2g2DZ.js":1,"/assets/user-membership-CLr_hKRg.css":1,"/assets/user-membership-DC97C8bl.js":1,"/assets/user-records-BZBm3JPM.js":1,"/assets/user-records-DKgUFudS.css":1,"/assets/v2rayN-5AcFJ2n9.js":1,"/assets/wallet-V_aY_r-c.js":1,"/assets/wallet-dsTHmKP1.css":1,"/assets/withdraw-Bxy0bJn_.css":1,"/assets/withdraw-CF74V0jW.js":1,"/assets/withdraw-cvx8-FcN.js":1,"/assets/withdraw-iG22KKRX.js":1,"/assets/withdraw-oLfQma0W.css":1,"/assets/xterm-DYP7pi_n.css":1,"/assets/yaml-DLDQyMHB.js":1}};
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
