/* ==========================================================================
   Dữ liệu chi tiết dự án (dễ dàng chỉnh sửa tại đây)
   ========================================================================== */
const PROJECTS_DATA = {
  taskflow: {
    category: 'Web App',
    year: '2026',
    title: 'TaskFlow — Quản lý công việc tối giản',
    summary:
      'Ứng dụng bảng Kanban nhẹ, không cần backend, giúp cá nhân sắp xếp công việc hằng ngày theo trạng thái Cần làm, Đang làm và Hoàn thành.',
    highlights: [
      'Kéo thả thẻ công việc mượt mà và hỗ trợ thao tác bằng bàn phím.',
      'Tự động lưu dữ liệu vào LocalStorage kèm chức năng xuất/nhập JSON.',
      'Tối ưu dung lượng dưới 25KB (HTML/CSS/JS thuần), mở tức thì.'
    ],
    role: 'Thiết kế UI & Lập trình Frontend',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    demoUrl: 'https://example.com',
    sourceUrl: 'https://github.com/'
  },
  'moc-studio': {
    category: 'UI/UX',
    year: '2025',
    title: 'Mộc Studio — Website kiến trúc',
    summary:
      'Trang portfolio phong cách tạp chí dành cho một studio kiến trúc tại TP. HCM, nhấn mạnh vào khoảng trắng, nhịp chữ và ảnh công trình.',
    highlights: [
      'Thiết kế toàn bộ wireframe và UI system trên Figma trước khi code.',
      'Bố cục CSS Grid linh hoạt từ màn hình rộng đến điện thoại.',
      'Đạt điểm Lighthouse 99/100 cho Performance và Accessibility.'
    ],
    role: 'UI/UX Designer & Frontend Developer',
    tags: ['Figma', 'CSS Grid', 'Responsive', 'Animation'],
    demoUrl: 'https://example.com',
    sourceUrl: 'https://github.com/'
  },
  'minicss-kit': {
    category: 'Open Source',
    year: '2025',
    title: 'Minimal Theme Kit',
    summary:
      'Bộ token biến CSS mã nguồn mở giúp lập trình viên nhanh chóng thêm chế độ Sáng/Tối hiện đại mà không cần cài đặt framework.',
    highlights: [
      'Độ tương phản chữ và nền đều đạt chuẩn WCAG AA.',
      'Tích hợp sẵn script chống chớp màn hình (FOUC) khi tải trang.',
      'Tài liệu hướng dẫn ngắn gọn, sao chép và dùng ngay trong 1 phút.'
    ],
    role: 'Tác giả & Duy trì dự án',
    tags: ['CSS Variables', 'WCAG AA', 'Open Source', 'MIT'],
    demoUrl: 'https://example.com',
    sourceUrl: 'https://github.com/'
  },
  'chi-tieu': {
    category: 'Web App',
    year: '2024',
    title: 'Sổ Chi Tiêu Nhanh',
    summary:
      'Công cụ ghi chép thu chi cá nhân trong vài giây, thống kê trực quan theo tuần/tháng bằng biểu đồ SVG tự vẽ.',
    highlights: [
      'Ghi nhanh giao dịch chỉ với số tiền, danh mục và ghi chú ngắn.',
      'Biểu đồ cột SVG sắc nét trên mọi độ phân giải màn hình.',
      'Hỗ trợ xuất báo cáo CSV mở trực tiếp bằng Excel hoặc Google Sheets.'
    ],
    role: 'Thiết kế & Phát triển toàn bộ',
    tags: ['JavaScript', 'LocalStorage', 'SVG', 'CSV Export'],
    demoUrl: 'https://example.com',
    sourceUrl: 'https://github.com/'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const printBtn = document.getElementById('print-cv-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const yearEl = document.getElementById('current-year');
  const toastEl = document.getElementById('toast');

  // Cập nhật năm hiện tại
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ========================================================================
  // Toast helper
  // ========================================================================
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // ========================================================================
  // Chuyển giao diện Sáng / Tối
  // ========================================================================
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch (e) {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }
      showToast(nextTheme === 'dark' ? 'Đã bật giao diện tối' : 'Đã bật giao diện sáng');
    });
  }

  // ========================================================================
  // Header border khi cuộn trang
  // ========================================================================
  const updateHeaderBorder = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateHeaderBorder();
  window.addEventListener('scroll', updateHeaderBorder, { passive: true });

  // ========================================================================
  // Menu di động
  // ========================================================================
  function closeMobileMenu() {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('is-open');
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mainNav.classList.toggle('is-open', !isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      if (!mainNav.classList.contains('is-open')) return;
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }

  // ========================================================================
  // In / Lưu PDF CV
  // ========================================================================
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // ========================================================================
  // Highlight mục đang xem trên thanh điều hướng
  // ========================================================================
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // ========================================================================
  // Hiệu ứng xuất hiện nhẹ khi cuộn (Scroll Reveal)
  // ========================================================================
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // ========================================================================
  // Lọc dự án theo danh mục
  // ========================================================================
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ========================================================================
  // Modal chi tiết dự án
  // ========================================================================
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalRole = document.getElementById('modal-role');
  const modalTags = document.getElementById('modal-tags');
  const modalDemo = document.getElementById('modal-demo');
  const modalSource = document.getElementById('modal-source');

  let lastFocused = null;

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA[projectId];
    if (!project || !modal) return;

    lastFocused = document.activeElement;
    modalCategory.textContent = project.category;
    modalYear.textContent = project.year;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalRole.textContent = project.role;
    modalDemo.href = project.demoUrl;
    modalSource.href = project.sourceUrl;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.openProject);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  // ========================================================================
  // Sao chép email
  // ========================================================================
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Đã chép';
        showToast('Đã sao chép địa chỉ email');
        window.setTimeout(() => {
          copyEmailBtn.textContent = 'Sao chép';
        }, 1800);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
    });
  }

  // ========================================================================
  // Kiểm tra & gửi biểu mẫu liên hệ (demo client-side)
  // ========================================================================
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formStatus.classList.remove('is-success', 'is-error');

      if (!name || !email || !message) {
        formStatus.textContent = 'Vui lòng điền đầy đủ họ tên, email và nội dung tin nhắn.';
        formStatus.classList.add('is-error');
        return;
      }

      if (!emailValid) {
        formStatus.textContent = 'Địa chỉ email chưa đúng định dạng. Bạn kiểm tra lại nhé.';
        formStatus.classList.add('is-error');
        return;
      }

      formStatus.textContent = `Cảm ơn ${name}! Tin nhắn đã được ghi nhận (chế độ demo).`;
      formStatus.classList.add('is-success');
      showToast('Gửi tin nhắn thành công (demo)');
      contactForm.reset();
    });
  }
});
