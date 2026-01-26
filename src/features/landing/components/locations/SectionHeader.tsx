interface SectionHeaderProps {
  heading: string
  highlight: string
  description: string
}

export const SectionHeader = ({ heading, highlight, description }: SectionHeaderProps) => {
  return (
    <div className="lg:px-12 flex flex-col md:flex-row md:items-end gap-6 mb-12 pr-6 pl-6 justify-between">
      <div>
        <h2 className="font-obviously text-4xl lg:text-5xl text-textPrimary mb-2">
          {heading} <br />
          <span className="text-highlight">{highlight}</span>
        </h2>
        <p className="font-poppins font-light text-textSecondary max-w-sm sm:max-w-md lg:max-w-lg">{description}</p>
      </div>
    </div>
  )
}
