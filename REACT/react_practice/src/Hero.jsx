function Hero() {

    const style = {
        color: 'blue',
        padding: '15px',
        backgroundColor: 'grey'
    };


    return(
        <div>
            <img src="" alt="" />
            <h2>Assumed to be a Hero Page</h2>
            <button style={style} onClick={()=>alert('Clicked!')}>Sign Up</button>
            <button className="btn-primary" onClick={()=>alert('Clicked!')}>Sign In</button>
            <Click name="click"/>
        </div>
    );
};

function Click(props){
    return(
        <h3>Why not {props.name} me!</h3>
    );
}

export default Hero
