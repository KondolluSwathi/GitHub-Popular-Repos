import './index.css'

const LanguageFilterItem = props => {
  const {isTabActive, languageFilterDetails, updatedActiveId} = props
  const {id, language} = languageFilterDetails
  const btnClassName = isTabActive
    ? 'active-language-btn language-btn'
    : 'language-btn'

  const onClickLanguageFilterBtn = () => {
    updatedActiveId(id)
  }

  return (
    <li>
      <button
        type="button"
        onClick={onClickLanguageFilterBtn}
        className={btnClassName}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
