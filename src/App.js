import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import SavedVideosContext from './context/SavedVideosContext'
import ThemeContext from './context/ThemeContext'
import './App.css'

// Replace your code here
class App extends Component {
  state = {
    savedVideosList: [],
    themeLight: true,
  }

  addVideos = video => {
    const {savedVideosList} = this.state
    this.setState(prevState => ({
      savedVideosList: [...prevState.savedVideosList, video],
    }))
  }

  deleteVideos = video => {
    const {savedVideosList} = this.state
    const filteredVideos = savedVideosList.filter(
      savedVideo => savedVideo.id !== video.id,
    )
    this.setState({savedVideosList: filteredVideos})
    console.log(savedVideosList)
  }

  updateTheme = () => {
    const {themeLight} = this.state
    this.setState({themeLight: !themeLight})
  }

  render() {
    const {savedVideosList, themeLight} = this.state
    return (
      <SavedVideosContext.Provider
        value={{
          savedVideosList,
          addVideos: this.addVideos,
          deleteVideos: this.deleteVideos,
        }}
      >
        <ThemeContext.Provider
          value={{
            themeLight,
            updateTheme: this.updateTheme,
          }}
        >
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/trending" component={Trending} />
            <ProtectedRoute exact path="/gaming" component={Gaming} />
            <ProtectedRoute
              exact
              path="/saved-videos"
              component={SavedVideos}
            />
            <ProtectedRoute
              exact
              path="/videos/:id"
              component={VideoItemDetails}
            />
            <Route path="*" component={NotFound} />
          </Switch>
        </ThemeContext.Provider>
      </SavedVideosContext.Provider>
    )
  }
}

export default App
