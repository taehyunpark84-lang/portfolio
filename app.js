(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
  $('#education').textContent = data.profile.education || '학교·전공, 교육과정, 자격증을 정리해 추가할 예정입니다.';
  $('.pending-profile .pending-tag').hidden = Boolean(data.profile.education);
  $('#certifications').innerHTML = tags(data.profile.certifications || [], '자격');
  $('#focus-list').innerHTML = data.profile.focus.map((item) => `<div class="focus-item"><span class="focus-icon" aria-hidden="true">${escape(item.icon)}</span><div><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p></div></div>`).join('');
  $('#skills-grid').innerHTML = data.skills.map((skill) => `<article class="skill-card"><span class="skill-icon" aria-hidden="true">${escape(skill.icon)}</span><h3>${escape(skill.title)}</h3><p>${escape(skill.description)}</p>${tags(skill.tags)}</article>`).join('');
  const preview = (project) => project.id === 'maeum'
    ? `<div class="preview-phone"><img src="./assets/maeum-chat.jpg" alt="공간 몰입형 AI 대화 앱 화면" width="532" height="1100" loading="lazy"></div><div class="preview-phone second"><img src="./assets/maeum-gallery.jpg" alt="생성한 콘텐츠를 보관하는 마음의 전시실" width="532" height="1100" loading="lazy"></div>`
    : `<div class="preview-browser"><img src="./assets/drivewell-home.jpg" alt="DRIVE WELL 타이어 관리 웹 서비스 메인 화면" width="866" height="536" loading="lazy"></div>`;
  $('#projects-grid').innerHTML = data.projects.map((project) => `<article class="project-card"><div class="project-preview ${escape(project.id)}"><span class="preview-caption">${escape(project.previewLabel)}</span>${preview(project)}<span class="preview-label">${escape(project.previewCaption)}</span></div><div class="project-body"><p class="project-type">${escape(project.type)}</p><h3>${escape(project.title)}</h3><p class="project-summary">${escape(project.summary)}</p>${tags(project.tags)}<div class="project-footer"><span>${escape(project.team)}</span><button class="detail-button" type="button" data-project="${escape(project.id)}" aria-label="${escape(project.title)} 프로젝트 상세 보기">프로젝트 자세히 <span aria-hidden="true">+</span></button></div></div></article>`).join('');
  const email = (data.profile.email ?? '').trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  $('#contact-email').innerHTML = validEmail
    ? `<span class="contact-icon" aria-hidden="true">@</span><span><small>EMAIL</small><a href="mailto:${escape(encodeURIComponent(email))}"><strong>${escape(email)}</strong></a></span>`
    : '<span class="contact-icon" aria-hidden="true">@</span><span><small>EMAIL</small><span class="placeholder-text">연락처 추가 예정</span></span>';
  $('#year').textContent = new Date().getFullYear();
  $('.project-notice').hidden = data.projects.every((project) => project.period && project.contribution && project.results);

  const dialog = $('#project-dialog');
  let opener;
  const detailSection = (title, value, placeholder) => `<section class="dialog-section${value ? '' : ' pending-box'}"><h3>${title}${value ? '' : ' <span class="pending-tag">추가 예정</span>'}</h3><p>${escape(value || placeholder)}</p></section>`;
  function openProject(project, button) {
    opener = button;
    const sourceLink = link(project.sourceUrl, 'GitHub 저장소');
    const demos = project.demos?.length ? project.demos : (project.demoUrl ? [{ url: project.demoUrl, label: '시연 보기' }] : []);
    const demoLinks = demos.map((demo) => link(demo.url, demo.label)).join(' ');
    const projectLinks = (sourceLink || '<span class="pending-link">프로젝트 소스 링크 추가 예정</span>') + ' ' + (demoLinks || '<span class="pending-link">시연 영상 추가 예정</span>');
    $('#dialog-content').innerHTML = `<p class="eyebrow">${escape(project.type)}</p><h2 id="dialog-title" class="dialog-title">${escape(project.title)}</h2><p class="dialog-summary">${escape(project.summary)}</p><div class="dialog-links">${projectLinks}</div><dl class="project-meta"><div><dt>프로젝트 구성</dt><dd>${escape(project.team)}</dd></div><div><dt>맡은 역할</dt><dd>${escape(project.role)}</dd></div><div><dt>개발 기간</dt><dd>${escape(project.period || '추가 예정')}</dd></div></dl>${project.purpose ? detailSection('기획 배경과 대상 사용자', project.purpose, '') : ''}<section class="dialog-section"><h3>사용자 경험의 흐름</h3><ol class="flow-list">${project.flow.map((step) => `<li>${escape(step)}</li>`).join('')}</ol></section><section class="dialog-section"><h3>주요 기능</h3><ul class="detail-list">${project.features.map((feature) => `<li>${escape(feature)}</li>`).join('')}</ul></section><section class="dialog-section"><h3>기술 구성</h3><p>${escape(project.architecture)}</p>${tags(project.tags)}</section>${detailSection('구체적인 개인 기여', project.contribution, '직접 구현한 기능과 담당 범위를 정리해 추가할 예정입니다.')}${detailSection('문제 해결 경험', project.troubleshooting, '개발 중 겪은 문제, 원인, 해결 과정과 결과를 추가할 예정입니다.')}${detailSection('확인한 결과', project.results, '확인 가능한 결과를 추가할 예정입니다.')}${project.lessons ? detailSection('배운 점', project.lessons, '') : ''}<div class="dialog-gallery">${project.gallery.map((image) => `<figure><img src="${escape(image.src)}" alt="${escape(image.alt)}" loading="lazy"><figcaption>${escape(image.caption)}</figcaption></figure>`).join('')}</div>`;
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
