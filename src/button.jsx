import state from "react";
function Button_func(props){
    return(
        <button className={props.className} onClick={props.onClick}>
            {props.text}
        </button>
    )
}
export default Button_func;