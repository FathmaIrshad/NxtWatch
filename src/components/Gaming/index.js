import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {SiYoutubegaming} from 'react-icons/si'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import SideBar from '../SideBar'
import ThemeContext from '../../context/ThemeContext'

import {
  HeadingContainer,
  HomeContainer,
  RetryButton,
  ThemeViewContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
class Gaming extends Component {
  state = {
    gamingResults: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingResults()
  }

  getGamingResults = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/gaming`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const fetchedData = await response.json()
    console.log(response)
    console.log(fetchedData)
    if (response.ok) {
      const updatedData = fetchedData.videos.map(video => ({
        id: video.id,
        thumbnail: video.thumbnail_url,
        title: video.title,
        viewCount: video.view_count,
      }))
      this.setState({
        gamingResults: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderResultsView = value => {
    const {themeLight} = value
    const {gamingResults} = this.state
    return (
      <div>
        <HeadingContainer
          data-testid="banner"
          className="p-4 heading d-flex  align-items-center"
          themeLight={themeLight}
        >
          <div>
            <SiYoutubegaming />
          </div>
          <h1>&nbsp;&nbsp;Gaming</h1>
        </HeadingContainer>
        <HomeContainer themeLight={themeLight} data-testid="gaming">
          <ul className="d-flex flex-wrap">
            {gamingResults.map(result => (
              <li key={result.id}>
                <Link
                  to={`/videos/${result.id}`}
                  style={{textDecoration: 'none'}}
                >
                  <img
                    src={result.thumbnail}
                    height="200px"
                    width="200px"
                    alt="video thumbnail"
                  />
                  <p>{result.title}</p>
                  <p>{result.viewCount} Watching Worldwide</p>
                </Link>
              </li>
            ))}
          </ul>
        </HomeContainer>
      </div>
    )
  }

  renderFailureView = value => {
    const {themeLight} = value
    return (
      <ThemeViewContainer themeLight={themeLight}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
          alt="failure view"
          height="150px"
          width="300px"
        />
        <h2>Oops! Something Went Wrong</h2>
        <p>
          We are having some trouble to complete your request. Please try again.
        </p>
        <RetryButton type="button" onClick={this.getGamingResults}>
          Retry
        </RetryButton>
      </ThemeViewContainer>
    )
  }

  renderLoadingView = value => {
    const {themeLight} = value
    return (
      <ThemeViewContainer
        className="loader-container"
        data-testid="loader"
        themeLight={themeLight}
      >
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </ThemeViewContainer>
    )
  }

  renderGamingResults = value => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderResultsView(value)
      case apiStatusConstants.failure:
        return this.renderFailureView(value)
      case apiStatusConstants.inProgress:
        return this.renderLoadingView(value)
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {themeLight} = value
          const {apiStatus, trendingResults} = this.state
          return (
            <div>
              <Header />
              <div className="d-flex">
                <div>
                  <SideBar />
                </div>
                <div>{this.renderGamingResults(value)}</div>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default Gaming
