import React from 'react'

const SavedVideosContext = React.createContext({
  savedVideosList: [],
  addVideos: () => {},
  deleteVideos: () => {},
})

export default SavedVideosContext
