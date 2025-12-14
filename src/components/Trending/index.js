import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import {BsDot} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import {formatDistanceToNowStrict} from 'date-fns'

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
class Trending extends Component {
  state = {
    trendingResults: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTrendingResults()
  }

  getTrendingResults = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/trending`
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
        channel: video.channel,
        id: video.id,
        publishedAt: video.published_at,
        thumbnail: video.thumbnail_url,
        title: video.title,
        viewCount: video.view_count,
      }))
      this.setState({
        trendingResults: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderResultsView = value => {
    const {themeLight} = value
    const {trendingResults} = this.state
    return (
      <div>
        <HeadingContainer
          data-testid="banner"
          className="p-4 heading d-flex align-items-center"
          themeLight={themeLight}
        >
          <div>
            <HiFire />
          </div>
          <h1>&nbsp;&nbsp;Trending</h1>
        </HeadingContainer>
        <HomeContainer themeLight={themeLight} data-testid="trending">
          <ul>
            {trendingResults.map(result => (
              <Link
                key={result.id}
                to={`/videos/${result.id}`}
                style={{textDecoration: 'none'}}
              >
                <li>
                  <img
                    src={result.thumbnail}
                    height="200px"
                    width="350px"
                    alt="video thumbnail"
                  />
                  <div>
                    <p>{result.title}</p>
                    <p>{result.channel.name}</p>
                    <div className="d-flex">
                      <p>{result.viewCount} views</p>
                      <p>
                        <BsDot />
                      </p>
                      <p>
                        {formatDistanceToNowStrict(
                          new Date(result.publishedAt),
                        )}{' '}
                        ago
                      </p>
                    </div>
                  </div>
                </li>
              </Link>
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
          view
          height="150px"
          width="300px"
        />
        <h2>Oops! Something Went Wrong</h2>
        <p>
          We are having some trouble to complete your request. Please try again.
        </p>
        <RetryButton type="button" onClick={this.getTrendingResults}>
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

  renderTrendingResults = value => {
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
                <div style={{flexGrow: 1}}>
                  {this.renderTrendingResults(value)}
                </div>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default Trending
