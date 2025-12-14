import styled from 'styled-components'

export const VideoDetailsContainer = styled.div`
  height: 100vh;
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#0f0f0f')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  img {
    margin: 10px;
  }
  padding: 20px;
  width: 100vw;
  font-weight: bold;
  .title {
    color: #616e7c;
  }
  .views {
    color: #94a3b8;
  }
  .description {
    color: #64748b;
  }
  .video-player {
    width: 900px;
  }
`
export const StyledButton = styled.button`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: transparent;
  border-width: 0px;
  font-weight: bold;
  color: ${props => (props.isActive === true ? '#2563eb' : '#64748b')};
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
    border-radius: 10px;
    text-align: center;
  }
`
