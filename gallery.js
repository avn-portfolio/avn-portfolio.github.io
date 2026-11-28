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
  "fernvale": {
    "title": "Fernvale Leisure Club & Resort",
    "images": [
      [
        "fernvale",
        "Fernvale resort website with aerial pool photography"
      ]
    ]
  },
  "expenses": {
    "title": "Expense tracking & liquidation",
    "images": [
      [
        "expenses",
        "Sign-in screen for the expenses tracker"
      ]
    ]
  },
  "tools": {
    "title": "Tool tracking & attendance",
    "images": [
      [
        "tools",
        "Construction Tool Tracker sign-in portal"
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
