import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import {
  Error,
  LoginContainer,
  Form,
  Logo,
  Body,
  LoginBtn,
} from './styledComponents'
import ThemeContext from '../../context/ThemeContext'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    showPwd: false,
  }

  onChangeusername = event => {
    this.setState({username: event.target.value})
  }

  onChangepassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeShowPwd = () => {
    const {showPwd} = this.state
    this.setState({showPwd: !showPwd})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    console.log(errorMsg)
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showSubmitError, errorMsg, showPwd} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <ThemeContext.Consumer>
        {value => {
          const {themeLight} = value
          return (
            <Body themeLight={themeLight}>
              <LoginContainer>
                <Logo
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                  alt="website logo"
                  width="300px"
                  height="80px"
                />
                <Form onSubmit={this.submitForm}>
                  <label htmlFor="username">Username</label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={this.onChangeusername}
                  />
                  <label htmlFor="password">Password</label>
                  {showPwd === true ? (
                    <input
                      id="password"
                      type="text"
                      placeholder="Password"
                      value={password}
                      onChange={this.onChangepassword}
                    />
                  ) : (
                    <input
                      id="password"
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={this.onChangepassword}
                    />
                  )}
                  <div className="d-flex justify-content-start align-items-center">
                    <input
                      type="checkbox"
                      id="showPwd"
                      className="mt-3"
                      checked={showPwd}
                      onChange={this.onChangeShowPwd}
                    />
                    <label htmlFor="showPwd" className="mb-2">
                      Show Password
                    </label>
                  </div>

                  <LoginBtn type="submit" className="btn btn-primary">
                    Login
                  </LoginBtn>
                  {showSubmitError && <Error>{errorMsg}</Error>}
                </Form>
              </LoginContainer>
            </Body>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default Login
