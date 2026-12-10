// Respect a saved preference, then the operating-system setting.
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const themeLabel = document.querySelector('#theme-toggle-label');
let activeTheme = root.dataset.theme || 'light';
try { activeTheme = localStorage.getItem('avn-portfolio-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch {}
function applyTheme(theme, save = false) {
  activeTheme = theme;
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeLabel.textContent = dark ? 'Light mode' : 'Dark mode';
  if (save) { try { localStorage.setItem('avn-portfolio-theme', theme); } catch {} }
}
applyTheme(activeTheme);
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => applyTheme(activeTheme === 'dark' ? 'light' : 'dark', true));

// Reveal content once as it enters the viewport. Reduced-motion users skip these effects.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const revealItems = document.querySelectorAll('.section-heading, .projects article, .service, .process-grid li, .profile, .founder-card');
  if (revealItems.length) {
    root.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    revealItems.forEach(item => { item.classList.add('reveal'); revealObserver.observe(item); });
  }
}

const galleries = {
  "quad": {
    "title": "QUAD document tracker",
    "images": [
      [
        "quad",
        "QUAD dashboard with document counts and classification totals"
      ],
      [
        "categories",
        "Document categories"
      ],
      [
        "subcategories",
        "Document subcategories"
      ]
    ]
  },
  "enrollment": {
    "title": "Enrollment evaluation",
    "images": [
      [
        "enrollment",
        "Enrollment evaluation dashboard and approval summary"
      ],
      [
        "analytics",
        "Enrollment activity by program"
      ]
    ]
  },
  "inventory": {
    "title": "Inventory workspace",
    "images": [
      [
        "inventory",
        "Inventory dashboard prototype in light mode"
      ],
      [
        "inventory-dark",
        "Dark-mode dashboard"
      ]
    ]
  },
  "expenses": {
    "title": "Expenses System",
    "images": [
      [
        "old-projects/expenses-01",
        "Expenses System sign-in screen"
      ],
      [
        "old-projects/expenses-02",
        "Dashboard and expense workflow"
      ],
      [
        "old-projects/expenses-03",
        "Supplier sales invoices list"
      ],
      [
        "old-projects/expenses-04",
        "Invoice detail view"
      ],
      [
        "old-projects/expenses-05",
        "Invoice editing form"
      ],
      [
        "old-projects/expenses-06",
        "Purchased-item price list"
      ],
      [
        "old-projects/expenses-07",
        "Add item to the price list"
      ],
      [
        "old-projects/expenses-08",
        "Expense liquidation report"
      ],
      [
        "old-projects/expenses-09",
        "User management"
      ]
    ]
  },
  "network": {
    "title": "Multi-Site Network Architecture",
    "images": [
      [
        "old-projects/network-01",
        "Network monitoring interface"
      ],
      [
        "old-projects/network-02",
        "Router and network status display"
      ],
      [
        "old-projects/network-03",
        "Multi-site network monitoring console"
      ],
      [
        "old-projects/network-04",
        "Network device command-line configuration"
      ]
    ]
  },
  "cctv": {
    "title": "Campus CCTV Surveillance Network",
    "images": [
      [
        "old-projects/cctv-01",
        "CCTV recorder and surveillance equipment"
      ],
      [
        "old-projects/cctv-02",
        "Installing an IP camera"
      ],
      [
        "old-projects/cctv-03",
        "Mounting a campus surveillance camera"
      ],
      [
        "old-projects/cctv-04",
        "Mobile view of camera feeds"
      ]
    ]
  },
  "tools": {
    "title": "Tool Tracking & Employee Attendance System",
    "images": [
      [
        "old-projects/tools-01",
        "Construction tool tracker sign-in"
      ],
      [
        "old-projects/tools-02",
        "Tool tracking dashboard"
      ],
      [
        "old-projects/tools-03",
        "Tool inventory list"
      ],
      [
        "old-projects/tools-04",
        "Employee directory"
      ],
      [
        "old-projects/tools-05",
        "Tool borrowing and scan flow"
      ],
      [
        "old-projects/tools-06",
        "Employee details form"
      ],
      [
        "old-projects/tools-07",
        "Add employee form"
      ],
      [
        "old-projects/tools-08",
        "Attendance report"
      ],
      [
        "old-projects/tools-09",
        "Audit trail"
      ]
    ]
  },
  "fernvale": {
    "title": "Fernvale Leisure Club & Resort Website",
    "images": [
      [
        "old-projects/fernvale-01",
        "Resort website homepage"
      ],
      [
        "old-projects/fernvale-02",
        "About Fernvale and property highlights"
      ],
      [
        "old-projects/fernvale-03",
        "Booking information for resort guests"
      ],
      [
        "old-projects/fernvale-05",
        "Direct booking page and guest information"
      ],
      [
        "old-projects/fernvale-06",
        "Accommodation introduction"
      ],
      [
        "old-projects/fernvale-07",
        "Room listings"
      ],
      [
        "old-projects/fernvale-08",
        "Activities and island adventures"
      ],
      [
        "old-projects/fernvale-09",
        "Resort gallery"
      ],
      [
        "old-projects/fernvale-10",
        "Dining information"
      ],
      [
        "old-projects/fernvale-11",
        "Guest amenities"
      ],
      [
        "old-projects/fernvale-12",
        "Guest testimonials"
      ],
      [
        "old-projects/fernvale-13",
        "Coron destination information"
      ],
      [
        "old-projects/fernvale-14",
        "Contact and booking section"
      ],
      [
        "old-projects/fernvale-15",
        "Mobile homepage"
      ],
      [
        "old-projects/fernvale-16",
        "Mobile resort navigation"
      ],
      [
        "old-projects/fernvale-17",
        "Mobile property introduction"
      ],
      [
        "old-projects/fernvale-18",
        "Mobile booking information"
      ],
      [
        "old-projects/fernvale-19",
        "Mobile booking flow"
      ],
      [
        "old-projects/fernvale-20",
        "Mobile accommodation listing"
      ],
      [
        "old-projects/fernvale-21",
        "Mobile resort footer"
      ]
    ]
  }
};
const dialog = document.querySelector('dialog');
const image = document.querySelector('#gallery-image');
const controls = document.querySelector('#controls');
let gallery;
let index = 0;

function showImage(position) {
  index = (position + gallery.images.length) % gallery.images.length;
  const [file, caption] = gallery.images[index];
  image.src = 'assets/' + file + '.webp';
  image.alt = caption;
  document.querySelector('#caption').textContent = caption;
  document.querySelector('#count').textContent = (index + 1) + ' / ' + gallery.images.length;
}
document.querySelectorAll('[data-gallery]').forEach(link => {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    gallery = galleries[link.dataset.gallery];
    document.querySelector('#gallery-title').textContent = gallery.title;
    controls.hidden = gallery.images.length === 1;
    showImage(0);
    dialog.showModal();
  });
});
document.querySelector('#prev').addEventListener('click', () => showImage(index - 1));
document.querySelector('#next').addEventListener('click', () => showImage(index + 1));
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showImage(index - 1);
  if (event.key === 'ArrowRight') showImage(index + 1);
});
