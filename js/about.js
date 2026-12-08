/* 游隙 PLAYGAP · 投稿表单
   非空校验 + 邮箱格式校验 + 内联错误 + 提交提示
   生成 mailto，不向服务器发送或存储任何数据
*/
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  // 保留 HTML required 作为无 JS 兜底；有 JS 时使用自定义提示
  form.noValidate = true;
  form.setAttribute('novalidate', '');

  var submitButton = form.querySelector('button[type="submit"]');
  var submitting = false;

  var fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name'),
      message: '请输入你的称呼。'
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email'),
      message: '请输入邮箱地址。'
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message'),
      message: '请写下具体内容。'
    },
    consent: {
      input: document.getElementById('contact-consent'),
      error: document.getElementById('error-consent'),
      message: '请先勾选同意，才能提交。'
    }
  };

  function fieldBox(input) {
    return input ? input.closest('.form-field') : null;
  }

  function setError(name, message) {
    var field = fields[name];
    if (!field || !field.input) return;
    var box = fieldBox(field.input);
    var hasError = Boolean(message);

    if (field.error) {
      field.error.textContent = message || '';
      field.error.hidden = !hasError;
    }
    field.input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    if (box) box.classList.toggle('is-invalid', hasError);
  }

  function clearStatus() {
    status.textContent = '';
    status.dataset.state = '';
  }

  function emailLooksValid(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    var ok = true;
    var firstInvalid = null;

    if (!fields.name.input.value.trim()) {
      setError('name', fields.name.message);
      firstInvalid = firstInvalid || fields.name.input;
      ok = false;
    } else {
      setError('name', '');
    }

    var email = fields.email.input.value.trim();
    if (!email) {
      setError('email', fields.email.message);
      firstInvalid = firstInvalid || fields.email.input;
      ok = false;
    } else if (!emailLooksValid(email)) {
      setError('email', '邮箱格式不正确，请检查后重试。');
      firstInvalid = firstInvalid || fields.email.input;
      ok = false;
    } else {
      setError('email', '');
    }

    if (!fields.message.input.value.trim()) {
      setError('message', fields.message.message);
      firstInvalid = firstInvalid || fields.message.input;
      ok = false;
    } else {
      setError('message', '');
    }

    if (!fields.consent.input.checked) {
      setError('consent', fields.consent.message);
      firstInvalid = firstInvalid || fields.consent.input;
      ok = false;
    } else {
      setError('consent', '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      status.dataset.state = 'error';
      status.textContent = '请先补全标红的必填项。';
    }
    return ok;
  }

  Object.keys(fields).forEach(function (name) {
    var field = fields[name];
    if (!field.input) return;
    var eventName = field.input.type === 'checkbox' ? 'change' : 'input';
    field.input.addEventListener(eventName, function () {
      setError(name, '');
      if (status.dataset.state === 'error') clearStatus();
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    submitting = true;
    status.dataset.state = 'success';
    status.textContent = '校验通过，正在打开邮件客户端，请在邮件中确认发送。';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = '正在打开邮件…';
    }

    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var email = String(data.get('email') || '').trim();
    var topic = String(data.get('topic') || '其他');
    var game = String(data.get('game') || '').trim();
    var message = String(data.get('message') || '').trim();

    var subject = '[游隙] ' + topic + ' · ' + name;
    var body = [
      '称呼：' + name,
      '邮箱：' + email,
      '反馈类型：' + topic,
      '相关游戏：' + (game || '未填写'),
      '',
      '具体内容：',
      message,
      '',
      '课程展示使用授权：已同意'
    ].join('\n');

    window.setTimeout(function () {
      window.location.href = 'mailto:hello@playgap.example?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      window.setTimeout(function () {
        submitting = false;
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = '生成邮件并发送';
        }
      }, 2200);
    }, 260);
  });

  form.addEventListener('reset', function () {
    Object.keys(fields).forEach(function (name) { setError(name, ''); });
    clearStatus();
  });
})();
