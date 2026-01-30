import {useState} from 'react'
import SuggestionItem from '../SuggestionItem'

import './index.css'

const GoogleSuggestions = props => {
  const {suggestionsList} = props
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const updateSearchInput = suggestion => {
    setSearchInput(suggestion)
  }

  const filteredSuggestions = suggestionsList.filter(eachItem =>
    eachItem.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="app-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
        className="google-img"
        alt="google logo"
      />

      <div className="search-container">
        <div className="input-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
            className="search-icon-img"
            alt="search icon"
          />
          <input
            type="search"
            value={searchInput}
            onChange={onChangeSearchInput}
            className="search-input"
            placeholder="Search Google"
          />
        </div>

        <ul className="suggestions-list">
          {filteredSuggestions.map(eachItem => (
            <SuggestionItem
              key={eachItem.id}
              suggestionDetails={eachItem}
              updateSearchInput={updateSearchInput}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default GoogleSuggestions
