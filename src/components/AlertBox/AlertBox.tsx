import type { AlertBoxProps } from "../../types";

const AlertBox = (props: AlertBoxProps) => {

    return (
        <div className={`alert-box__wrapper ${props.type}`}>
            <div className="alert-box">

               <h3>{props.message}</h3>
               
               {props.children}
            </div>
            <button className="x-btn" onClick={props.onClose}>X</button>
        </div>
    );
}

export default AlertBox;
