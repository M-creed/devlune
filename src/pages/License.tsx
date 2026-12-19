import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useTr } from '../i18n';

const mit = `MIT License

Copyright (c) 2026 DevLune contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const allowed = [
  'Use the code at work, at home, in a commercial product or in a class.',
  'Copy it, change it, and build something different with it.',
  'Ship it inside your own product, including a paid one.',
  'Publish your modified version, under any licence you like.',
];

const required = [
  'Keep the copyright line and this permission notice in every copy or substantial part of the software you distribute.',
  'Understand that the software comes with no warranty, and the authors are not liable for problems it causes.',
];

const notRequired = [
  'You do not have to share your changes back, and you do not have to open-source your product.',
  'You do not have to credit DevLune in your interface, only keep the notice in the source you distribute.',
  'You cannot use the DevLune name or logo as your own, because the licence covers the code, not the brand.',
];

export function LicensePage() {
  const tr = useTr();
  useSeo({
    title: 'License',
    description:
      'DevLune is released under the MIT licence: the full text, plus a plain-English explanation of what you can do with the code.',
    path: '/license',
  });

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="max-w-3xl" dir="ltr">
        <p className="font-mono text-[0.7rem] text-muted">{tr('license')}</p>
        <h1 className="mt-2 h-page">{tr('MIT License')}</h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
          {tr(
            'DevLune is open source under the MIT licence. It is one of the most permissive licences available: you can use the code for almost anything, including commercial work, as long as you keep the copyright notice. The full text is below, followed by what it means in plain English.',
          )}
        </p>

        <section className="card-c mt-6" aria-labelledby="plain">
          <h2 id="plain" className="h-section">
            {tr('What it means in practice')}
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-ok">
                <Check size={12} /> {tr('You can')}
              </h3>
              <ul className="mt-1.5 space-y-1.5">
                {allowed.map((item) => (
                  <li key={item} className="text-[0.8rem] leading-relaxed text-muted">
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-warn">
                <Check size={12} /> {tr('You must')}
              </h3>
              <ul className="mt-1.5 space-y-1.5">
                {required.map((item) => (
                  <li key={item} className="text-[0.8rem] leading-relaxed text-muted">
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                <X size={12} /> {tr('You do not')}
              </h3>
              <ul className="mt-1.5 space-y-1.5">
                {notRequired.map((item) => (
                  <li key={item} className="text-[0.8rem] leading-relaxed text-muted">
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
            {tr(
              'This paragraph is a summary for convenience, not a substitute for the licence. If the two ever disagree, the licence text below wins.',
            )}
          </p>
        </section>

        <section className="mt-5" aria-labelledby="text">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h2 id="text" className="h-section">
              {tr('The full licence')}
            </h2>
            <a
              href={`${site.github}/blob/main/LICENSE`}
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-[0.7rem] text-brand hover:underline"
            >
              {tr('LICENSE in the repository →')}
            </a>
          </div>
          <pre className="tool-output scrollbar-thin max-h-none text-[0.78rem]">{mit}</pre>
        </section>

        <p className="mt-5 text-[0.82rem] text-muted">
          {tr(
            "The licence covers the source code. The site's written content, the name and the logo are not part of that grant. See the",
          )}{' '}
          <Link to="/terms" className="text-brand hover:underline">
            {tr('terms of use')}
          </Link>{' '}
          {tr('for the hosted site and the')}{' '}
          <Link to="/privacy" className="text-brand hover:underline">
            {tr('privacy policy')}
          </Link>{' '}
          {tr('for what the site stores.')}
        </p>
      </div>
    </div>
  );
}
