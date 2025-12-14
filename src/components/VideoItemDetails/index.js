import ReactPlayer from 'react-player'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {BiLike, BiDislike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'
import {formatDistanceToNowStrict} from 'date-fns'
import Loader from 'react-loader-spinner'

import SavedVideosContext from '../../context/SavedVideosContext'
import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import SideBar from '../SideBar'
import {
  VideoDetailsContainer,
  StyledButton,
  ThemeViewContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoItemDetail: {},
    apiStatus: apiStatusConstants.initial,
    likeStatus: false,
    dislikeStatus: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const data = await response.json()
      const updatedData = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        channel: {
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        },
        thumbnailUrl: data.video_details.thumbnail_url,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      console.log(updatedData)
      this.setState({
        videoItemDetail: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoadingView = themevalue => {
    const {themeLight} = themevalue
    return (
      <ThemeViewContainer
        className="products-details-loader-container"
        themeLight={themeLight}
        data-testid="loader"
      >
        <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
      </ThemeViewContainer>
    )
  }

  renderVideoDetailsFailureView = themevalue => {
    const {themeLight} = themevalue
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
        <button type="button" onClick={this.getVideoDetails}>
          Retry
        </button>
      </ThemeViewContainer>
    )
  }

  renderVideoDetailsView = themevalue => (
    <SavedVideosContext.Consumer>
      {value => {
        const {addVideos, deleteVideos, savedVideosList} = value
        const {themeLight} = themevalue
        const {videoItemDetail, likeStatus, dislikeStatus} = this.state
        const {channel, videoUrl} = videoItemDetail || {}
        const {name, profileImageUrl, subscriberCount} =
          videoItemDetail.channel || {}
        const videoCurrentlyExists = savedVideosList.find(
          video => video.id === videoItemDetail.id,
        )
        const saveButtonText =
          videoCurrentlyExists !== undefined ? 'Saved' : 'Save'

        const onClickDisLike = () => {
          this.setState(prevState => ({
            dislikeStatus: !prevState.dislikeStatus,
            likeStatus: false,
          }))
        }
        const onClickLike = () => {
          this.setState(prevState => ({
            likeStatus: !prevState.likeStatus,
            dislikeStatus: false,
          }))
        }
        const onClicksave = () => {
          if (videoCurrentlyExists !== undefined) {
            deleteVideos(videoItemDetail)
          } else {
            addVideos(videoItemDetail)
          }
        }

        return (
          <VideoDetailsContainer
            data-testid="videoItemDetails"
            themeLight={themeLight}
          >
            <ReactPlayer url={videoUrl} className="mb-3 video-player" />
            <p className="title">{videoItemDetail.title}</p>
            <div className="d-flex justify-content-between">
              <div className="d-flex views">
                <p>{videoItemDetail.viewCount} views &nbsp;&nbsp;&nbsp;</p>
                <p>
                  {formatDistanceToNowStrict(
                    new Date(videoItemDetail.publishedAt),
                  )}{' '}
                  ago
                </p>
              </div>
              <div className="d-flex">
                <StyledButton
                  type="button"
                  onClick={onClickLike}
                  isActive={likeStatus}
                >
                  <BiLike />
                  Like
                </StyledButton>
                <StyledButton
                  type="button"
                  onClick={onClickDisLike}
                  isActive={dislikeStatus}
                >
                  <BiDislike />
                  DisLike
                </StyledButton>

                <StyledButton
                  type="button"
                  onClick={onClicksave}
                  isActive={videoCurrentlyExists !== undefined}
                  data-testid={`save-button-${videoItemDetail.id}`}
                >
                  <MdPlaylistAdd /> {saveButtonText}
                </StyledButton>
              </div>
            </div>
            <hr />
            <div className="d-flex">
              <div>
                <img src={profileImageUrl} alt="channel logo" height="40px" />
              </div>
              <div>
                <p className="title">{name}</p>
                <p className="views">{subscriberCount} subscribers</p>
                <p className="description">{videoItemDetail.description}</p>
              </div>
            </div>
          </VideoDetailsContainer>
        )
      }}
    </SavedVideosContext.Consumer>
  )

  renderVideoDetails = themevalue => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoDetailsView(themevalue)
      case apiStatusConstants.failure:
        return this.renderVideoDetailsFailureView(themevalue)
      case apiStatusConstants.inProgress:
        return this.renderLoadingView(themevalue)
      default:
        return null
    }
  }

  render() {
    const {videoItemDetail, likeStatus, dislikeStatus} = this.state
    return (
      <ThemeContext.Consumer>
        {themevalue => {
          const {themeLight} = themevalue
          return (
            <div>
              <Header />
              <div className="d-flex">
                <SideBar />
                {this.renderVideoDetails(themevalue)}
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default VideoItemDetails
