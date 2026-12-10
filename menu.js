const content = document.querySelector('[data-menu-content]');
const index = document.querySelector('[data-menu-index]');
const loading = document.createElement('p');
loading.setAttribute('role', 'status');
loading.textContent = 'Loading menu…';
content.replaceChildren(loading);

function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
}

function link(text, href, className) {
    const node = element('a', text, className);
    node.href = href;
    return node;
}

function dishes(items) {
    const list = element('ul', null, 'diner-dishes');
    for (const item of items) {
        const row = element('li', null, 'diner-dish');
        row.append(element('strong', item.name || item.title, 'diner-dish-name'));
        if (item.price) row.append(element('span', item.price, 'diner-price'));
        if (item.badge) row.append(element('span', item.badge, 'diner-badge'));
        if (item.description) row.append(element('p', item.description, 'diner-description'));
        list.append(row);
    }
    return list;
}

const renderBlock = {
    list: (block) => dishes(block.items),
    'featured-item': (block) => dishes([block]),
    subheading: (block) => element('h3', block.text),
    badge: (block) => element('p', block.text, 'diner-badge'),
    note(block) {
        const note = element('p', null, 'diner-note');
        if (block.label) note.append(element('strong', `${block.label}: `));
        note.append(block.text);
        return note;
    },
    'chip-group'(block) {
        const group = element('div');
        if (block.label) group.append(element('h4', block.label));
        const list = element('ul', null, 'diner-flavors');
        list.append(...block.items.map((item) => element('li', item)));
        group.append(list);
        return group;
    },
};

function renderMenu(menu) {
    document.querySelector('.diner h1').textContent = menu.pageTitle || 'Our Menu';
    const pdfs = document.querySelector('[data-menu-pdfs]');
    for (const pdf of menu.pdfLinks || []) {
        const anchor = link(pdf.label, pdf.href);
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        pdfs.append(anchor);
    }

    const sections = document.createDocumentFragment();
    for (const category of menu.categories) {
        const entry = element('li');
        entry.append(link(category.navLabel || category.title, `#${category.id}`));
        index.append(entry);

        const section = element('section', null, 'diner-category');
        section.id = category.id;
        section.tabIndex = -1;
        const heading = element('h2', category.title);
        heading.id = `${category.id}-title`;
        section.setAttribute('aria-labelledby', heading.id);
        section.append(heading);
        for (const block of category.content) {
            if (Object.hasOwn(renderBlock, block.type)) section.append(renderBlock[block.type](block));
        }
        section.append(link('Back to categories', '#menu-categories', 'diner-back'));
        sections.append(section);
    }
    index.closest('nav').hidden = menu.categories.length === 0;
    content.replaceChildren(sections);

    const hash = location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
}

try {
    const response = await fetch('menu-data.json');
    if (!response.ok) throw new Error(`Menu request failed with HTTP ${response.status}`);
    renderMenu(await response.json());
} catch (error) {
    const message = element('p', 'Unable to load the menu right now. Please try again shortly.');
    message.setAttribute('role', 'status');
    content.replaceChildren(message);
    console.error(error);
}
