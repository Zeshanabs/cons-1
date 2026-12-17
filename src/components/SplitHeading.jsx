// Heading whose lines rise out of a mask on scroll (picked up by useReveal).
// Pass `lines` as an array; each entry can be a string or JSX.
export default function SplitHeading({ as: Tag = 'h2', lines, className = '', manual = false, ...rest }) {
  return (
    <Tag className={className} {...(manual ? {} : { 'data-split': '' })} {...rest}>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <span className="split-inner">{line}</span>
        </span>
      ))}
    </Tag>
  )
}
