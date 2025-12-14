import styled from 'styled-components'

export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  padding: 20px;
  padding-bottom: 0px;
  width: 80vw;
  font-family: 'Roboto';
  color: #475569;
  .closeBtn {
    background-color: transparent;
    border-width: 0px;
    margin-top: 0px;
    padding-top: 0px;
    margin-bottom: auto;
    margin-left: auto;
  }
`
export const HomeContainer = styled.div`
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#181818')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  width: 80vw;
  padding: 40px;
  input {
    background-color: transparent;
    border: 1px solid #7e858e;
    color: #7e858e;
  }
  button {
    background-color: ${props => (props.themeLight ? '#f4f4f4' : '#313031')};
    color: #7e858e;
    border-color: #7e858e;
    border: 1px solid #7e858e;
  }
`
export const ResultList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  color: #64748b;
  font-weight: normal;
  li {
    list-style-type: none;
    width: 20vw;
    margin: 10px;
  }

  div {
    line-height: normal;
  }
`
export const Title = styled.p`
  font-weight: 600;
  color: ${props => (props.themeLight ? '#231f20' : '#f4f4f4')};
`
export const RetryButton = styled.button`
  width: 100px;
  height: 50px;
  color: white;
  font-weight: bold;
  border-radius: 10px;
  background-color: #4f46e5;
  text-align: center;
`
export const ThemeViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#000000')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  button {
    width: 100px;
    height: 50px;
    color: white;
    font-weight: bold;
    border-radius: 10px;
    background-color: #4f46e5;
    text-align: center;
  }
`
