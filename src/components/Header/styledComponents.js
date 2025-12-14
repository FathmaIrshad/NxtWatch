import styled from 'styled-components'

export const IconContainer = styled.div`
  button {
    margin-left: 20px;
  }
  img {
    margin-left: 20px;
  }
  .popup-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
  }
`
export const ThemeButton = styled.button`
  border-width: 0px;
  background-color: transparent;
  margin-topn: 0px;
  padding-top: 0px;
  font-size: 30px;
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
`
export const HeaderBody = styled.div`
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#1e293b')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
`

export const PopUpDesignContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #383838;
  border-radius: 10px;
  height: 150px;
`
