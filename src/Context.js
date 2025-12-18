import { createContext, useReducer } from "react"; //use context api(hook) for adding functionality in my button(moon,sun)
export const themeContext = createContext();

const initialState = {darkMode : false};

const ThemeReducer = (state, action)=>{
    switch(action.type){  //switch change based on action type
        case 'Toggle': // if action type is toggle then what to do
            return{darkMode: !state.darkMode};
        default:     // in default return to current state
            return state; 
    }
};
export const ThemeProvider = (props) =>{
    const [state, dispatch]= useReducer(ThemeReducer, initialState) //state management process
    return(
        <themeContext.Provider value={{state, dispatch}}>
        {props.children}
        </themeContext.Provider>
    )
}