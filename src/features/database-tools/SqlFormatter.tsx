import { useMemo, useState } from 'react';
import { Panel, PanelHeader, Output, InfoNote } from '../../components/tools/Panel';
import { CopyButton } from '../../components/common/CopyButton';
import { Toggle } from '../../components/common/Toggle';
import { formatSql } from '../../lib/sql-format';
import { useTr } from '../../i18n';

const SAMPLE =
  "select u.id, u.name, count(o.id) as orders from users u left join orders o on o.user_id = u.id where u.created_at > now() - interval '30 days' group by u.id, u.name order by orders desc limit 20;";

export default function SqlFormatter() {
  const tr = useTr();
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState(2);
  const [uppercase, setUppercase] = useState(true);

  const output = useMemo(
    () => (input.trim() ? formatSql(input, { indent, uppercaseKeywords: uppercase }) : ''),
    [input, indent, uppercase],
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('SQL input')}
          actions={
            <>
              <button type="button" className="btn btn-sm" onClick={() => setInput(SAMPLE)}>
                {tr('Load example')}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setInput('')}
                disabled={!input}
              >
                {tr('Clear')}
              </button>
            </>
          }
        />
        <label className="sr-only" htmlFor="sql-input">
          {tr('SQL input')}
        </label>
        <textarea
          id="sql-input"
          className="textarea scrollbar-thin h-80 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="select id, name from users where active = true order by name;"
          spellCheck={false}
        />
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-muted">
            {tr('Indent')}
            <select
              className="select h-8 w-20 text-xs"
              value={indent}
              onChange={(event) => setIndent(Number(event.target.value))}
            >
              <option value={2}>2</option>
              <option value={4}>4</option>
            </select>
          </label>
          <Toggle
            id="sql-uppercase"
            checked={uppercase}
            onChange={setUppercase}
            label={tr('Uppercase keywords')}
          />
        </div>
        <InfoNote>
          {tr(
            'String literals, quoted identifiers and comments are preserved exactly. The formatter does not validate SQL: it reformats the tokens it recognises and leaves anything else alone.',
          )}
        </InfoNote>
      </Panel>

      <Panel>
        <PanelHeader
          title={tr('Formatted')}
          actions={<CopyButton value={output} label={tr('Copy')} />}
        />
        <Output
          value={output}
          empty={tr('Formatted SQL appears here.')}
          label={tr('Formatted SQL')}
        />
        {output ? (
          <p className="hint mt-2">
            {output.split('\n').length} {tr('lines')}
          </p>
        ) : null}
      </Panel>
    </div>
  );
}
