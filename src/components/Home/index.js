import {Component} from 'react'
import {Redirect, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {IoMdSearch, IoMdClose} from 'react-icons/io'
import Loader from 'react-loader-spinner'
import {formatDistanceToNowStrict} from 'date-fns'
import {BsDot} from 'react-icons/bs'
import ThemeContext from '../../context/ThemeContext'

import Header from '../Header'
import SideBar from '../SideBar'
import {
  BannerContainer,
  HomeContainer,
  ResultList,
  RetryButton,
  Title,
  ThemeViewContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  noResults: 'NO_RESULTS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    watchResults: [],
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getResults()
  }

  getResults = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const fetchedData = await response.json()
    if (response.ok) {
      const updatedData = fetchedData.videos.map(video => ({
        channel: video.channel,
        id: video.id,
        publishedAt: video.published_at,
        thumbnail: video.thumbnail_url,
        title: video.title,
        viewCount: video.view_count,
      }))
      if (updatedData.length === 0) {
        this.setState({apiStatus: apiStatusConstants.noResults})
      } else {
        this.setState({
          watchResults: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      }
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  renderSearchResultsView = () => (
      <ThemeContext.Consumer>
        {value => {
          const {themeLight, updateTheme} = value
          const {watchResults} = this.state
          return (
            <ResultList>
              <ul>
                {watchResults.map(result => (
                  <li key={result.id}>
                    <Link to={`/videos/${result.id}`}>
                      <img
                        src={result.thumbnail}
                        alt="video thumbnail"
                        height="150px"
                        width="280px"
                        className="m-2"
                      />

                      <div className="d-flex">
                        <img
                          src={result.channel.profile_image_url}
                          alt="channel logo"
                          height="60px"
                          className="m-2"
                        />
                        <div>
                          <Title themeLight={themeLight}>{result.title}</Title>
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
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </ResultList>
          )
        }}
      </ThemeContext.Consumer>
    )

  renderNoResultsView = value => {
    const {themeLight} = value
    return (
      <ThemeViewContainer themeLight={themeLight}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          alt="no videos"
          height="300px"
          width="400px"
        />
        <h2>No Search Results Found</h2>
        <p>Try different key words or remove search filter</p>
        <RetryButton type="button" onClick={this.getResults}>
          Retry
        </RetryButton>
      </ThemeViewContainer>
    )
  }

  renderSearchResultsFailureView = value => {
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
        <RetryButton type="button" onClick={this.getResults}>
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

  renderViews = value => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSearchResultsView()
      case apiStatusConstants.noResults:
        return this.renderNoResultsView(value)
      case apiStatusConstants.failure:
        return this.renderSearchResultsFailureView(value)
      case apiStatusConstants.inProgress:
        return this.renderLoadingView(value)
      default:
        return null
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }
    return (
      <ThemeContext.Consumer>
        {value => {
          const {themeLight, updateTheme} = value
          const {watchResults, apiStatus, searchInput, showBanner} = this.state

          return (
            <div>
              <Header />
              <div className="d-flex">
                <SideBar />

                <div>
                  {showBanner && (
                    <BannerContainer className="d-flex" data-testid="banner">
                      <div>
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                          height="40px"
                          width="200px"
                          className="mb-4"
                        />
                        <p className="h5">
                          Buy Nxt Watch Premium prepaid plans with UPI
                        </p>
                        <button
                          type="button"
                          className="btn btn-outline-dark mt-3"
                        >
                          GET IT NOW
                        </button>
                      </div>
                      <button
                        data-testid="close"
                        type="button"
                        className="closeBtn"
                        onClick={() => this.setState({showBanner: false})}
                      >
                        <IoMdClose />
                      </button>
                    </BannerContainer>
                  )}

                  <HomeContainer data-testid="home" themeLight={themeLight}>
                    <div>
                      <input
                        type="search"
                        placeholder="Search"
                        className="p-2"
                        value={searchInput}
                        onChange={this.onChangeSearchInput}
                      />
                      <button
                        type="button"
                        className="p-2"
                        data-testid="searchButton"
                        onClick={this.getResults}
                      >
                        <IoMdSearch />
                      </button>
                    </div>
                    {this.renderViews(value)}
                  </HomeContainer>
                </div>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
