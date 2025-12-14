import styled from 'styled-components'

export const SidebarContainer = styled.div`
  padding: 50px;
  padding-top: 30px;
  padding-bottom: 30px;
  width: 20vw;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: bold;
  height: 100vh;
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#1e293b')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  span {
    margin: 20px;
    font-size: 25px;
  }
`
export const LinkButtons = styled.div`
  li {
    list-style-type: none;
  }
`
export const SideBarButton = styled.button`
  border-width: 0px;
  text-decoration: underline;
  text-decoration-color: transparent;
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
  background-color: ${props => {
    if (props.isActive) {
      return '#e1e9f0'
    }
    return props.themeLight ? '#f9f9f9' : '#1e293b'
  }};
  font-weight: ${props => (props.isActive ? 'bold' : 'normal')};
  span {
    color: ${props => (props.isActive ? 'red' : ' #94a3b8')};
  }
`
