import styled from 'styled-components'

export const HeadingContainer = styled.div`
    background-color:${props => (props.themeLight ? '#f1f1f1' : '#000000')};
    height:140px;
    div{
        width:80px;
        height:80px;
        font-size:30px;
        color:#ff0b37;
        background-color: #e1e9f0;
        display:flex;
        justify-content:center;
        align-items:center;
        border-width:30px;
        border-radius:50px;
        border-width:0px;
    }
    h1{
        font-size:28px;
        font-weight-bold;
        color:${props => (props.themeLight ? '#1e293b' : '#f9f9f9')}; 
    }
    
`
export const HomeContainer = styled.div`
  width: 80vw;
  height: 100vh;
  padding: 40px;
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '0f0f0f')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  li {
    list-style-type: none;
    display: flex;
    flex-direction: column;
    margin: 20px;
    text-decoration-color: #f9f9f9;
    color: #94a3b8;
    img {
      margin: 10px;
    }
    h1 {
      font-size: 25px;
      font-weight: bold;
      color: ${props => (props.themeLight ? '#231f20' : '#ebebeb')};
    }
  }
`
export const RetryButton = styled.button`
  width: 200px;
  height: 80px;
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
