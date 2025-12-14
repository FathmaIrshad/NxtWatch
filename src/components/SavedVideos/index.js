import {Link} from 'react-router-dom'
import {HiFire} from 'react-icons/hi'
import {BsDot} from 'react-icons/bs'
import {formatDistanceToNowStrict} from 'date-fns'

import Header from '../Header'
import SideBar from '../SideBar'
import SavedVideosContext from '../../context/SavedVideosContext'
import ThemeContext from '../../context/ThemeContext'

import {
  HeadingContainer,
  HomeContainer,
  ThemeViewContainer,
} from './styledComponents'

const SavedVideos = () => (
    <SavedVideosContext.Consumer>
      {value => (
          <ThemeContext.Consumer>
            {themevalue => {
              const {themeLight} = themevalue
              const {savedVideosList} = value
              return (
                <div>
                  <Header />
                  <div className="d-flex">
                    <div>
                      <SideBar />
                    </div>
                    <div style={{flexGrow: 1}}>
                      <HeadingContainer
                        data-testid="banner"
                        className="p-4 heading d-flex  align-items-center"
                        themeLight={themeLight}
                      >
                        <div>
                          <HiFire />
                        </div>
                        <h1>&nbsp;&nbsp;Saved Videos</h1>
                      </HeadingContainer>

                      <HomeContainer
                        themeLight={themeLight}
                        data-testid="savedVideos"
                      >
                        {savedVideosList.length > 0 ? (
                          <ul>
                            {savedVideosList.map(video => (
                              <Link
                                key={video.id}
                                to={`/videos/${video.id}`}
                                style={{textDecoration: 'none'}}
                              >
                                <li className="d-flex">
                                  <img
                                    src={video.thumbnailUrl}
                                    alt="video thumbnail"
                                    height="200px"
                                    width="350px"
                                  />
                                  <div>
                                    <p>{video.title}</p>
                                    <p>{video.channel.name}</p>
                                    <div className="d-flex">
                                      <p>{video.viewCount} views</p>
                                      <p>
                                        <BsDot />
                                      </p>
                                      <p>
                                        {formatDistanceToNowStrict(
                                          new Date(video.publishedAt),
                                        )}{' '}
                                        ago
                                      </p>
                                    </div>
                                  </div>
                                </li>
                              </Link>
                            ))}
                          </ul>
                        ) : (
                          <ThemeViewContainer themeLight={themeLight}>
                            <img
                              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                              alt="no saved videos"
                              height="250px"
                              width="250px"
                            />
                            <h1>No Saved Videos Found</h1>
                            <p>You can save your videos while watching them</p>
                          </ThemeViewContainer>
                        )}
                      </HomeContainer>
                    </div>
                  </div>
                </div>
              )
            }}
          </ThemeContext.Consumer>
        )}
    </SavedVideosContext.Consumer>
  )
export default SavedVideos
