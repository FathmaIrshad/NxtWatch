import styled from 'styled-components'

export const Error = styled.p`
  color: red;
  font-size: 15px;
`
export const Body = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.themeLight ? '#f9f9f9' : '#000000')};
  color: ${props => (props.themeLight ? '#1e293b' : '#f9f9f9')};
`
export const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 30vw;
  height: 70vh;
  font-family: 'Roboto';
  box-shadow: 5px 10px 5px 10px #ebebeb;
  padding: 30px;
`

export const Logo = styled.img`
  margin-bottom: 50px;
`
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;

  input {
    margin-bottom: 20px;
    border: 2px solid #e2e8f0;
    color: #94a3b8;
    padding: 10px;
    border-radius: 5px;
    align-items: flex-start;
  }
  label {
    margin: 5px;
    color: #64748b;
    font-weight: bold;
  }
`
export const LoginBtn = styled.button`
  color: #ffffff;
`
