import styled from 'styled-components'

export const HomeContainer = styled.div`
    background-color:#f9f9f9;
    width:80vw;
    height:100vh;
    padding:40px;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    background-color:${props => (props.themeLight ? '#f9f9f9' : '#000000')};
    color:${props => (props.themeLight ? '#1e293b' : '#f9f9f9')}; 
        img{
            height:300px;
            width:400px;
            margin:10px;
        }
       
        h1{
        font-size:25px;
        font-weight:bold;
        color:${props => (props.themeLight ? '#231f20' : '#ebebeb')}; 
        }
    }
    
`
