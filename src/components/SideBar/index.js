import {Component} from 'react'
import {Link} from 'react-router-dom'
import {MdHome, MdPlaylistAdd} from 'react-icons/md'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import ThemeContext from '../../context/ThemeContext'

import {SidebarContainer, LinkButtons, SideBarButton} from './styledComponents'

const tabsList = [
  {
    tabId: 'HOME',
    displayText: 'Home',
    icon: <MdHome />,
    linking: '/',
  },
  {
    tabId: 'TRENDING',
    displayText: 'Trending',
    icon: <HiFire />,
    linking: '/trending',
  },
  {
    tabId: 'GAMING',
    displayText: 'Gaming',
    icon: <SiYoutubegaming />,
    linking: '/gaming',
  },
  {
    tabId: 'SAVED_VIDEOS',
    displayText: 'Saved Videos',
    icon: <MdPlaylistAdd />,
    linking: '/saved-videos',
  },
]

class SideBar extends Component {
  state = {activeTabId: tabsList[0].tabId}

  clickTabItem = tabValue => {
    const {activeTabId} = this.state
    this.setState({activeTabId: tabValue})
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {themeLight} = value
          const {activeTabId} = this.state
          return (
            <SidebarContainer
              className="d-flex flex-column justify-content-between"
              themeLight={themeLight}
            >
              <LinkButtons themeLight={themeLight}>
                <ul>
                  {tabsList.map(tab => (
                    <Link
                      key={tab.tabId}
                      to={tab.linking}
                      style={{textDecoration: 'none'}}
                    >
                      <li>
                        <SideBarButton
                          type="button"
                          onClick={() => this.clickTabItem(tab.tabId)}
                          isActive={activeTabId === tab.tabId}
                          themeLight={themeLight}
                        >
                          <span>{tab.icon}</span>
                          {tab.displayText}
                        </SideBarButton>
                      </li>
                    </Link>
                  ))}
                </ul>
              </LinkButtons>

              <div>
                <p>CONTACT US</p>
                <div>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                    height="40px"
                    className="m-2 mb-3"
                  />
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                    height="40px"
                    className="m-2 mb-3"
                  />
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                    height="40px"
                    className="m-2 mb-3"
                  />
                </div>
                <p>Enjoy! Now to see your channels and recommendations!</p>
              </div>
            </SidebarContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default SideBar
