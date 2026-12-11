import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('./', import.meta.url);
const read = (name) => readFileSync(new URL(name, root), 'utf8');
const templates = {
    navbar: read('navbar.html').trim(),
    footer: read('footer.html').trim(),
};
const check = process.argv.includes('--check');

for (const page of readdirSync(root).filter((name) => name.endsWith('.html') && !['navbar.html', 'footer.html'].includes(name))) {
    const original = read(page);
    const newline = original.includes('\r\n') ? '\r\n' : '\n';
    let updated = original;

    for (const [name, template] of Object.entries(templates)) {
        const start = `<!-- Shared ${name} start -->`;
        const end = `<!-- Shared ${name} end -->`;
        const region = new RegExp(`^([ \\t]*)${start}[\\s\\S]*?^\\1${end}$`, 'm');
        if (!region.test(updated)) throw new Error(`Missing shared ${name} markers in ${page}`);

        const markup = name === 'navbar'
            ? template.replace(/<a href="([^"]+)"/g, (link, href) => href === page ? `${link} aria-current="page"` : link)
            : template;

        updated = updated.replace(region, (_, indent) => [start, ...markup.split(/\r?\n/), end]
            .map((line) => line ? indent + line : '').join(newline));
    }

    if (updated === original) continue;
    if (check) {
        console.error(`Shared layout is out of date in ${page}`);
        process.exitCode = 1;
    } else {
        writeFileSync(new URL(page, root), updated);
    }
}
