(() => {
  'use strict';
  const args = new URLSearchParams(location.hash.slice(1));
  history.replaceState(null, '', location.pathname);
  const state = args.get('state') || '';
  const port = Number(args.get('port'));
  const challenge = args.get('challenge') || '';
  const message = document.getElementById('status');
  const verify = document.getElementById('verify');
  const cancel = document.getElementById('cancel');
  if (window.top !== window || !/^[\w-]{43}$/.test(state) || !/^[\w-]{22,256}$/.test(challenge) ||
      !Number.isInteger(port) || port < 1024 || port > 65535) {
    message.textContent = '请从米白云客户端重新发起登录。';
    return;
  }
  // Never redirect to a supplied URL. The secret path belongs to the local app.
  function finish(name, value) {
    const form = document.createElement('form');
    form.method = 'post';
    form.action = `http://127.0.0.1:${port}/callback/${state}`;
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.append(input);
    document.body.append(form);
    form.submit();
  }
  cancel.disabled = false;
  cancel.onclick = () => finish('cancel', '1');
  if (!window.isSecureContext || !window.PublicKeyCredential || !navigator.credentials) {
    message.textContent = '当前浏览器或网站不支持通行密钥，请返回客户端使用其他登录方式。';
    return;
  }
  function encode(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
      .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }
  verify.disabled = false;
  verify.onclick = async () => {
    verify.disabled = true;
    try {
      const credential = await navigator.credentials.get({
        publicKey: {
          challenge: Uint8Array.from(atob(challenge.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0)),
          rpId: location.hostname, userVerification: 'required', timeout: 90000
        }
      });
      const r = credential.response;
      finish('credential', JSON.stringify({
        type: credential.type, id: credential.id, rawId: encode(credential.rawId),
        clientExtensionResults: credential.getClientExtensionResults(),
        response: {
          authenticatorData: encode(r.authenticatorData), clientDataJSON: encode(r.clientDataJSON),
          signature: encode(r.signature), userHandle: r.userHandle ? encode(r.userHandle) : null
        }
      }));
    } catch {
      message.textContent = '验证未完成，请确认已在此网站绑定通行密钥，或返回客户端重新登录。';
      verify.disabled = false;
    }
  };
})();
