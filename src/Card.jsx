import './App.css';

function Card(props){

    return(
        <div className="card">
            <h2>{props.title}</h2>
            <p>{props.description}</p>
            {props.children}
        </div>
    )

}

export default Card;







