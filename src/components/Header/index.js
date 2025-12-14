import {Link, withRouter} from 'react-router-dom'
import {FaMoon} from 'react-icons/fa'
import Cookies from 'js-cookie'
import {FiSun} from 'react-icons/fi'
import Popup from 'reactjs-popup'
import ThemeContext from '../../context/ThemeContext'
import 'reactjs-popup/dist/index.css'

import {
  IconContainer,
  ThemeButton,
  HeaderBody,
  PopUpDesignContainer,
} from './styledComponents'

const Header = props => (
  <ThemeContext.Consumer>
    {value => {
      const {themeLight, updateTheme} = value

      const onClickConfirmLogout = () => {
        Cookies.remove('jwt_token')
        const {history} = props
        history.replace('/login')
      }

      const onUpdateTheme = () => {
        updateTheme(themeLight)
      }

      return (
        <HeaderBody
          className="d-flex justify-content-between p-4"
          themeLight={themeLight}
        >
          <Link to="/">
            {themeLight ? (
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                height="40px"
                alt="website logo"
              />
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                height="40px"
                alt="website logo"
              />
            )}
          </Link>
          <IconContainer className="d-flex justify-content-around">
            <ThemeButton
              type="button"
              data-testid="theme"
              onClick={onUpdateTheme}
              themeLight={themeLight}
            >
              {themeLight ? <FaMoon /> : <FiSun />}
            </ThemeButton>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
              height="40px"
            />
            <Popup
              modal
              className="popup-content"
              trigger={
                themeLight ? (
                  <button type="button" className="btn btn-outline-primary">
                    Logout
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-dark border border-light"
                  >
                    Logout
                  </button>
                )
              }
            >
              {close => (
                <PopUpDesignContainer>
                  <p>Are you sure, you want to logout?</p>
                  <div>
                    <button
                      type="button"
                      data-testid="cancel-logout-button"
                      className="btn btn-outline-secondary m-2"
                      onClick={() => close()}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary m-2"
                      data-testid="confirm-logout-button"
                      onClick={() => {
                        onClickConfirmLogout()
                        close()
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </PopUpDesignContainer>
              )}
            </Popup>
          </IconContainer>
        </HeaderBody>
      )
    }}
  </ThemeContext.Consumer>
)
export default withRouter(Header)
