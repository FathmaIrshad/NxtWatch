import Header from '../Header'
import SideBar from '../SideBar'
import ThemeContext from '../../context/ThemeContext'
import {HomeContainer} from './styledComponents'

const NotFound = () => (
    <ThemeContext.Consumer>
      {value => {
        const {themeLight} = value
        return (
          <div>
            <Header />
            <div className="d-flex">
              <SideBar />
              <HomeContainer themeLight={themeLight} style={{flexGrow: 1}}>
                {themeLight ? (
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
                    alt="not found"
                  />
                ) : (
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png"
                    alt="not found"
                  />
                )}
                <h1>Page Not Found</h1>
                <p>We are sorry, the page you requested could not be found.</p>
              </HomeContainer>
            </div>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )

export default NotFound
