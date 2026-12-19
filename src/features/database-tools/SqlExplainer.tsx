import { useMemo, useState } from 'react';
import { Panel, PanelHeader, ErrorNote } from '../../components/tools/Panel';
import { splitClauses } from '../../lib/sql-format';
import { useTr } from '../../i18n';

const CLAUSE_HELP: Record<string, string> = {
  SELECT: 'Chooses the columns and expressions that appear in the result.',
  FROM: 'Names the tables the query reads, with aliases.',
  'LEFT JOIN': 'Keeps every row from the left table, filling missing right-side columns with NULL.',
  'RIGHT JOIN':
    'Keeps every row from the right table, filling missing left-side columns with NULL.',
  'INNER JOIN': 'Keeps only rows that match on both sides.',
  'FULL JOIN': 'Keeps rows from both sides, filling the missing side with NULL.',
  'CROSS JOIN': 'Produces the cartesian product of both tables.',
  WHERE: 'Filters individual rows before grouping.',
  'GROUP BY': 'Groups rows that share values, so aggregates can be computed per group.',
  HAVING: 'Filters groups after aggregation, unlike WHERE which filters rows before it.',
  'ORDER BY': 'Sorts the final result set.',
  LIMIT: 'Caps the number of rows returned.',
  OFFSET: 'Skips a number of rows before returning results.',
  UNION: 'Combines the rows of two result sets and removes duplicates.',
  'UNION ALL': 'Combines the rows of two result sets and keeps duplicates.',
  WITH: 'Defines a common table expression that later parts of the query can use.',
  VALUES: 'Supplies literal rows, usually for an INSERT.',
  SET: 'Lists the column assignments for an UPDATE.',
};

const EXECUTION_ORDER = [
  'FROM and JOIN: build the working set of rows.',
  'WHERE: discard rows that do not match.',
  'GROUP BY: collapse rows into groups.',
  'HAVING: discard groups that do not match.',
  'SELECT: compute the output columns and aliases.',
  'ORDER BY: sort the result.',
  'LIMIT and OFFSET: cut the result down to the requested window.',
];

export default function SqlExplainer() {
  const tr = useTr();
  const [input, setInput] = useState('');

  const clauses = useMemo(() => (input.trim() ? splitClauses(input) : []), [input]);
  const tables = useMemo(() => {
    const found = new Set<string>();
    for (const clause of clauses) {
      if (!/^(FROM|.*JOIN)$/.test(clause.keyword)) continue;
      const tokens = clause.body.split(/[\s,]+/).filter(Boolean);
      for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index] ?? '';
        if (/^[A-Za-z_][A-Za-z0-9_$.]*$/.test(token)) found.add(token);
      }
    }
    return [...found].filter((name) => !['ON', 'AS', 'USING'].includes(name.toUpperCase()));
  }, [clauses]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel>
        <PanelHeader
          title={tr('SQL query')}
          actions={
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setInput('')}
              disabled={!input}
            >
              {tr('Clear')}
            </button>
          }
        />
        <label className="sr-only" htmlFor="explain-input">
          {tr('SQL query')}
        </label>
        <textarea
          id="explain-input"
          className="textarea scrollbar-thin h-64 w-full"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="select o.id, o.total from orders o where o.total > 100 order by o.total desc;"
          spellCheck={false}
        />
        <p className="hint mt-2">
          {tr(
            'Nothing is executed and no database is contacted. This is a reading aid for understanding a query, not an execution plan.',
          )}
        </p>
        {input.trim() && clauses.length === 0 ? (
          <ErrorNote>{tr('No recognised SQL clause was found in this text.')}</ErrorNote>
        ) : null}
      </Panel>

      <Panel>
        <PanelHeader title={tr('Breakdown')} />
        {clauses.length === 0 ? (
          <p className="text-sm text-muted">{tr('Paste a query to see its clauses explained.')}</p>
        ) : (
          <div className="space-y-2">
            {clauses.map((clause, index) => (
              <div
                key={`${clause.keyword}-${index}`}
                className="rounded-lg border border-line bg-surface-2 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-brand">
                    {clause.keyword}
                  </span>
                </div>
                <p className="mt-1 text-[0.8rem] text-muted">
                  {CLAUSE_HELP[clause.keyword] ?? 'Part of the statement.'}
                </p>
                <code className="mt-1 block break-words font-mono text-[0.75rem] text-fg-soft">
                  {clause.body.slice(0, 240)}
                  {clause.body.length > 240 ? '...' : ''}
                </code>
              </div>
            ))}
            {tables.length > 0 ? (
              <p className="text-xs text-muted">
                {tr('Tables referenced:')}{' '}
                <span className="font-mono text-fg">{tables.join(', ')}</span>
              </p>
            ) : null}
            <details className="rounded-lg border border-line bg-surface-2 px-3 py-2">
              <summary className="cursor-pointer text-xs font-semibold text-fg-soft">
                {tr('Logical execution order')}
              </summary>
              <ol className="mt-2 list-decimal space-y-1 pl-4 text-[0.78rem] text-muted">
                {EXECUTION_ORDER.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </details>
          </div>
        )}
      </Panel>
    </div>
  );
}
