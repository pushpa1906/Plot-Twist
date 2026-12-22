import { formatVariantNumber } from '../lib/combinations.ts'
import { colorName, describeFootnote, formatRate, type Totals, type VariantResult } from '../lib/insights.ts'
import Card from './Card.tsx'

interface VariationsTableProps {
  results: readonly VariantResult[]
  totals: Totals
}

// Below md each row becomes a small block. The roles keep table semantics when CSS changes `display`.
const ROW = 'grid grid-cols-3 gap-x-3 gap-y-2 border-b border-border-soft py-4 md:table-row md:border-0'
const CELL = 'md:table-cell md:px-3 md:py-2 md:align-top'
const NUMBER = `order-2 ${CELL} md:text-right`

function MobileLabel({ children }: { children: string }) {
  return <span className="block text-small text-text-secondary md:hidden">{children}</span>
}

export default function VariationsTable({ results, totals }: VariationsTableProps) {
  return (
    <Card className="sm:p-10">
      <h2 id="table-heading" className="text-section font-semibold">
        All Variations
      </h2>
      <p className="mt-2 text-lg text-text-secondary">Compare the details and simulated performance of each variation.</p>

      <table role="table" aria-labelledby="table-heading" className="mt-6 block w-full text-left md:table">
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row" className="md:table-row">
            {['Variant', 'Headline / CTA', 'Color'].map((heading) => (
              <th key={heading} role="columnheader" scope="col" className={`${CELL} font-semibold`}>
                {heading}
              </th>
            ))}
            {['Views', 'Clicks', 'Click rate'].map((heading) => (
              <th key={heading} role="columnheader" scope="col" className={`${NUMBER} font-semibold`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {results.map(({ variant, views, clicks, rate, isTop }) => (
            <tr key={variant.id} role="row" className={ROW}>
              <th role="rowheader" scope="row" className={`col-span-2 font-semibold ${CELL}`}>
                V{formatVariantNumber(variant.number)}
                {isTop && (
                  <span className="ml-2 inline-block rounded-input bg-top-tag px-3 py-0.5 text-small whitespace-nowrap text-top-tag-text md:mt-1 md:ml-0 md:table">
                    Highest click rate
                  </span>
                )}
              </th>
              <td role="cell" className={`order-1 col-span-3 break-words ${CELL}`}>
                {variant.headline}
                <span className="block text-text-secondary">{variant.cta}</span>
              </td>
              <td role="cell" className={`justify-self-end ${CELL}`}>
                <span aria-hidden="true" className="inline-block size-7 rounded-full" style={{ backgroundColor: variant.color }} />
                <span className="sr-only">{colorName(variant.color)}</span>
              </td>
              <td role="cell" className={NUMBER}>
                <MobileLabel>Views</MobileLabel>
                {views}
              </td>
              <td role="cell" className={NUMBER}>
                <MobileLabel>Clicks</MobileLabel>
                {clicks}
              </td>
              <td role="cell" className={NUMBER}>
                <MobileLabel>Click rate</MobileLabel>
                {formatRate(rate)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot role="rowgroup" className="block font-semibold md:table-footer-group">
          <tr role="row" className="grid grid-cols-3 gap-x-3 pt-4 md:table-row">
            <th role="rowheader" scope="row" className={`col-span-3 ${CELL}`}>
              Total
            </th>
            <td role="cell" className="hidden md:table-cell" />
            <td role="cell" className="hidden md:table-cell" />
            <td role="cell" className={NUMBER}>
              <MobileLabel>Views</MobileLabel>
              {totals.views}
            </td>
            <td role="cell" className={NUMBER}>
              <MobileLabel>Clicks</MobileLabel>
              {totals.clicks}
            </td>
            <td role="cell" className={NUMBER}>
              <MobileLabel>Click rate</MobileLabel>
              {formatRate(totals.rate, 1)}
            </td>
          </tr>
        </tfoot>
      </table>

      <p className="mt-6 text-text-secondary">{describeFootnote(results)}</p>
    </Card>
  )
}
