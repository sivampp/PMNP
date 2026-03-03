import { React } from 'react';
import { useState, useEffect } from 'react';
import './score.css';
import showVideo from '../components/add/showVideo';

export default function ScoreBoard() {

    const [score, addRun] = useState(0);
    const [ball, addBall] = useState(0);
    const [balls, addBalls] = useState([]);
    const [wicket, addWicket] = useState(0);
    const [wide, addWide] = useState(0);
    const [noball, addNoball] = useState(0);
    const [over, addOver] = useState({});
    const isLegalBall = (b) => b !== "wd" && b !== "N";
    const [overs, setOvers] = useState({});



    const updateScore = (run) => {
        addRun(score + run);
        addBall(ball + 1);
        addBalls([...balls, run]);

    };

    const updateWicket = () => {
        addWicket(wicket + 1);
        addBall(ball + 1);
        addBalls([...balls, 'W']);
    };

    const resetScore = () => {
        addRun(0);
        addBall(0);
        addBalls([]);
        addWicket(0);
    };

    const updateWide = () => {
        addRun(score + 1);
        addWide(wide + 1);
        addBalls([...balls, 'wd']);
    };

    const updatNoball = () => {
        addRun(score + 1);
        addNoball(noball + 1);
        addBalls([...balls, 'N']);
    };





    const updateOvers = () => {
        const addBall = (ball, bowler) => {
            setOvers(prevOvers => {
                let newOvers = [...prevOvers];

                // if no overs yet, start first over
                if (newOvers.length === 0) {
                    newOvers.push({
                        overNo: 1,
                        bowler,
                        balls: []
                    });
                }

                let currentOver = { ...newOvers[newOvers.length - 1] };
                let balls = [...currentOver.balls];

                balls.push(ball);

                currentOver.balls = balls;
                newOvers[newOvers.length - 1] = currentOver;

                // count legal balls
                const legalBallCount = balls.filter(isLegalBall).length;

                // if 6 legal balls → create next over
                if (legalBallCount === 6) {
                    newOvers.push({
                        overNo: currentOver.overNo + 1,
                        bowler, // you can change bowler later
                        balls: []
                    });
                }

                return newOvers;
            });
        };
    };


    return (
        <div className='score-board'>
            <div className='score-section'>
            <div>Score :
                <div className='score-line'> <div className='runs'>{score} - {wicket} </div>
                    <div>{Math.floor(ball / 6)}. {ball % 6}  overs </div>
                </div>
            </div>
            <div> Over :   </div>
            <div>Balls : {
                balls.map((b, i) => {
                    return <span key={i} >{b}{`   `}</span> ;
                })
            } </div>
            <div className='buttons'>
                <button onClick={() => updateScore(0)}>0</button>
                <button onClick={() => updateScore(1)}>1</button>
                <button onClick={() => updateScore(2)}>2</button>
                <button onClick={() => updateScore(3)}>3</button>
                <button onClick={() => updateScore(4)}>4</button>
                <button onClick={() => updateScore(5)}>5</button>
                <button onClick={() => updateScore(6)}>6</button>
                <button onClick={() => updateWide()}>Wide</button>
                <button onClick={() => updatNoball()}>Noball</button>
                <button onClick={() => updateWicket()}>Wicket</button>
                <button onClick={() => resetScore()}>Reset Score</button>
            </div>
            </div>
            <showVideo/>
        </div>
    );
};