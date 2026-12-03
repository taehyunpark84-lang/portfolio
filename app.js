(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const iconPaths = {
    idea: '<path d="M9 18h6m-5 3h4M8.2 14.5a6 6 0 1 1 7.6 0c-.9.7-1.3 1.6-1.3 3.5h-5c0-1.9-.4-2.8-1.3-3.5Z"/>',
    heart: '<path d="M20.4 4.6a5.4 5.4 0 0 0-7.6 0l-.8.8-.8-.8a5.4 5.4 0 0 0-7.6 7.6L12 21l8.4-8.8a5.4 5.4 0 0 0 0-7.6Z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M7.5 10.5h6m-3-3v6"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 4v2"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v8"/>',
    book: '<path d="M12 5v16M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 2-3-3-6-3-9-2V4Z"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.7-1.6 6.7-7A5.4 5.4 0 0 0 19.2 4c.1-1.1-.1-2.2-.6-3 0 0-1.1-.4-3.7 1.4a13 13 0 0 0-6.8 0C5.5.6 4.4 1 4.4 1a5.8 5.8 0 0 0-.6 3 5.4 5.4 0 0 0-1.5 4.4c0 5.4 3.4 6.6 6.7 7A3.4 3.4 0 0 0 8 18v4"/>'
  };
  const icon = (name) => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name] || iconPaths.idea}</svg>`;
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  const safeUrl = (value) => {
    try { const url = new URL(value); return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''; }
    catch { return ''; }
  };
  const tags = (values, label = '사용 기술') => `<ul class="tags" aria-label="${escape(label)}">${values.map((tag) => `<li>${escape(tag)}</li>`).join('')}</ul>`;
  const link = (url, label, className = 'button secondary') => {
    const href = safeUrl(url);
    return href ? `<a class="${className}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>` : '';
  };
  document.querySelectorAll('[data-name]').forEach((el) => { el.textContent = data.profile.name; });
  document.querySelectorAll('[data-github]').forEach((el) => {
    const href = safeUrl(data.profile.github);
    if (href) el.href = href;
    else el.remove();
  });
  $('#hero-description').textContent = data.profile.heroDescription;
  $('#about-lead').textContent = data.profile.aboutLead;
  $('#about-description').textContent = data.profile.aboutDescription;
  const education = (data.profile.education || '').split(/\n\s*\n/);
  $('#academic').textContent = education[0] || '추가 예정';
  $('#training').textContent = education.slice(1).join('\n\n') || '추가 예정';
  $('#certifications').innerHTML = tags(data.profile.certifications || [], '자격');
  $('#focus-list').innerHTML = data.profile.focus.map((item, index) => `<div class="focus-item"><span class="focus-icon" aria-hidden="true">${icon(['search', 'chip', 'people'][index])}</span><div><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p></div></div>`).join('');
  $('#skills-grid').innerHTML = data.skills.map((skill, index) => `<article class="skill-card"><span class="skill-icon" aria-hidden="true">${icon(['chip', 'code', 'people'][index])}</span><h3>${escape(skill.title)}</h3><p>${escape(skill.description)}</p>${tags(skill.tags)}</article>`).join('');
  const preview = (project) => project.id === 'maeum'
    ? `<div class="preview-phone"><img src="./assets/maeum-v2/chat.jpg" alt="공간 몰입형 AI 대화 앱 화면" width="798" height="1714" loading="lazy"></div><div class="preview-phone second"><img src="./assets/maeum-v2/council-discussion.jpg" alt="네 캐릭터와 고민을 나누는 마음회의" width="866" height="1852" loading="lazy"></div>`
    : `<div class="preview-browser"><img src="./assets/drivewell-home.jpg" alt="DRIVE WELL 타이어 관리 웹 서비스 메인 화면" width="866" height="536" loading="lazy"></div>`;
  const projectFocus = (project, detailed = false) => `<dl class="project-focus${detailed ? ' dialog-focus' : ''}" aria-label="${escape(project.title)}의 개인 역할과 해결한 문제"><div class="focus-role"><dt>내 역할</dt><dd>${escape(project.roleSummary || project.role)}</dd></div><div class="focus-problem"><dt>해결한 문제</dt><dd><ul>${(project.problemCases || []).map((item) => `<li>${escape(item.title)}</li>`).join('')}</ul></dd></div></dl>`;
  $('#projects-grid').innerHTML = data.projects.map((project) => `<article class="project-card"><div class="project-preview ${escape(project.id)}"><span class="preview-caption">${escape(project.previewLabel)}</span>${preview(project)}<span class="preview-label">${escape(project.previewCaption)}</span></div><div class="project-body"><p class="project-type">${escape(project.type)}</p><h3>${escape(project.title)}</h3>${projectFocus(project)}<p class="project-summary">${escape(project.summary)}</p>${tags(project.tags)}<div class="project-footer"><span>${escape(project.team)}</span><button class="detail-button" type="button" data-project="${escape(project.id)}" aria-label="${escape(project.title)} 프로젝트 상세 보기">프로젝트 자세히 <span aria-hidden="true">+</span></button></div></div></article>`).join('');
  const email = (data.profile.email ?? '').trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  $('#contact-email').innerHTML = validEmail
    ? `<span class="contact-icon" aria-hidden="true">${icon('mail')}</span><span><small>EMAIL</small><a href="mailto:${escape(encodeURIComponent(email))}"><strong>${escape(email)}</strong></a></span>`
    : `<span class="contact-icon" aria-hidden="true">${icon('mail')}</span><span><small>EMAIL</small><span class="placeholder-text">연락처 추가 예정</span></span>`;
  $('#year').textContent = new Date().getFullYear();
  $('.project-notice').hidden = data.projects.every((project) => project.period && project.contribution && project.results);

  const dialog = $('#project-dialog');
  let opener;
  const detailText = (value) => String(value ?? '').replace(/([.!?])[\t ]+(?=\S)/g, '$1\n').split(/\n+/).filter((line) => line.trim()).map((line) => `<span class="copy-line">${escape(line.trim())}</span>`).join('');
  const detailSection = (title, value, placeholder) => `<section class="dialog-section${value ? '' : ' pending-box'}"><h3>${title}${value ? '' : ' <span class="pending-tag">추가 예정</span>'}</h3><p>${detailText(value || placeholder)}</p></section>`;
  const renderScreens = (images) => `<div class="dialog-gallery">${images.map((image) => `<figure><a href="${escape(image.src)}" target="_blank" rel="noopener" aria-label="${escape(image.caption)} 원본 화면 크게 보기"><img src="${escape(image.src)}" alt="${escape(image.alt)}"${image.width && image.height ? ` width="${Number(image.width)}" height="${Number(image.height)}"` : ''} loading="lazy"></a><figcaption>${escape(image.caption)}</figcaption></figure>`).join('')}</div>`;
  const renderGallery = (project) => {
    if (!project.gallery.some((image) => image.group)) return `<section class="dialog-section service-screens"><h3>실제 서비스 화면</h3>${renderScreens(project.gallery)}</section>`;
    const groups = [...new Set(project.gallery.map((image) => image.group))];
    return `<section class="dialog-section screen-collection"><h3>완성 앱 화면</h3><p class="screen-hint">${detailText('항목을 펼쳐 기능별 화면을 확인하세요. 이미지를 누르면 크게 볼 수 있습니다.')}</p>${groups.map((group, i) => `<details class="screen-group"${i === 0 ? ' open' : ''}><summary>${escape(group)}<span>${project.gallery.filter((image) => image.group === group).length}개 화면</span></summary>${renderScreens(project.gallery.filter((image) => image.group === group))}</details>`).join('')}</section>`;
  };
  const renderProblems = (project) => {
    if (!project.problemCases?.length) return detailSection('내가 해결한 문제', project.troubleshooting, '문제 해결 경험을 추가할 예정입니다.');
    return `<section class="dialog-section personal-problems"><h3>내가 해결한 문제</h3>${project.problemCases.map((item, i) => `<article class="problem-case"><h4><span class="case-number">${String(i + 1).padStart(2, '0')}</span>${escape(item.title)}</h4><dl class="problem-steps">${[['문제', item.problem, 'problem'], ['해결', item.solution, 'solution'], ['확인한 결과', item.result, 'result']].map(([label, copy, kind]) => `<div class="step-${kind}"><dt>${label}</dt><dd>${detailText(copy)}</dd></div>`).join('')}</dl></article>`).join('')}</section>`;
  };
  function openProject(project, button) {
    opener = button;
    const sourceLink = link(project.sourceUrl, 'GitHub 저장소');
    const demos = project.demos?.length ? project.demos : (project.demoUrl ? [{ url: project.demoUrl, label: '시연 보기' }] : []);
    const demoLinks = demos.map((demo) => link(demo.url, demo.label)).join(' ');
    const projectLinks = (sourceLink || '<span class="pending-link">프로젝트 소스 링크 추가 예정</span>') + ' ' + (demoLinks || '<span class="pending-link">시연 영상 추가 예정</span>');
    $('#dialog-content').innerHTML = `<p class="eyebrow">${escape(project.type)}</p><h2 id="dialog-title" class="dialog-title">${escape(project.title)}</h2><p class="dialog-summary">${detailText(project.summary)}</p>${projectFocus(project, true)}<div class="dialog-links">${projectLinks}</div><dl class="project-meta"><div><dt>프로젝트 구성</dt><dd>${escape(project.team)}</dd></div><div><dt>내 역할</dt><dd>${escape(project.role)}</dd></div><div><dt>개발 기간</dt><dd>${escape(project.period || '추가 예정')}</dd></div></dl>${detailSection('내가 맡은 역할', project.contribution, '개인 담당 업무를 추가할 예정입니다.')}${renderProblems(project)}${!project.problemCases?.length ? detailSection('확인한 결과', project.results, '확인한 결과를 추가할 예정입니다.') : ''}${project.lessons ? detailSection('배운 점', project.lessons, '') : ''}${project.purpose ? detailSection('기획 배경과 대상 사용자', project.purpose, '') : ''}<section class="dialog-section"><h3>서비스 이용 흐름</h3><ol class="flow-list">${project.flow.map((step) => `<li>${escape(step)}</li>`).join('')}</ol></section><section class="dialog-section"><h3>주요 서비스 기능</h3><ul class="detail-list">${project.features.map((feature) => `<li>${detailText(feature)}</li>`).join('')}</ul></section><section class="dialog-section"><h3>기술 구성</h3><p>${detailText(project.architecture)}</p>${tags(project.tags)}</section>${renderGallery(project)}`;

    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
    $('.dialog-close').focus();
  }
  document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => {
      const project = data.projects.find((item) => item.id === button.dataset.project);
      if (project) openProject(project, button);
    });
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); opener?.focus(); });

  const menu = $('.menu-toggle');
  const nav = $('#main-nav');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); });
  nav.querySelectorAll('a').forEach((anchor) => anchor.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => { if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
  const visual = $('.hero-visual');
  if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    visual.addEventListener('pointermove', (event) => {
      const bounds = visual.getBoundingClientRect();
      visual.style.setProperty('--mx', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
      visual.style.setProperty('--my', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    });
    visual.addEventListener('pointerleave', () => { visual.style.removeProperty('--mx'); visual.style.removeProperty('--my'); });
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) nav.querySelectorAll('a').forEach((anchor) => { const active = anchor.getAttribute('href') === `#${entry.target.id}`; anchor.classList.toggle('active', active); if (active) anchor.setAttribute('aria-current', 'location'); else anchor.removeAttribute('aria-current'); }); });
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
  }
})();
