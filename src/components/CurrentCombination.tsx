import type { Variant } from '../types.ts'

export default function CurrentCombination({ variant }: { variant: Variant }) {
  return (
    <table className="w-full">
      <caption className="pb-4 text-left font-semibold">Current Combination</caption>
      <tbody>
        {(
          [
            ['Headline', variant.headline],
            ['CTA', variant.cta],
          ] as const
        ).map(([label, value]) => (
          <tr key={label}>
            <th scope="row" className="py-3 pr-4 text-left align-top font-normal text-text-secondary">
              {label}
            </th>
            <td className="py-3 text-right text-small break-words">{value}</td>
          </tr>
        ))}
        <tr>
          <th scope="row" className="py-3 pr-4 text-left font-normal text-text-secondary">
            Accent
          </th>
          <td className="py-3">
            <span
              aria-hidden="true"
              className="ml-auto block h-5 w-24 rounded-sm"
              style={{ backgroundColor: variant.color }}
            />
            <span className="sr-only">{variant.color}</span>
          </td>
        </tr>
      </tbody>
    </table>
  )
}
