import React from 'react'

const ThemeContext = React.createContext({
  themeLight: true,
  updateTheme: () => {},
})

export default ThemeContext
