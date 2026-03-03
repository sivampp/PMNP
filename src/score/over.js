





const isLegalBall = (b) => b !== "wd" && b !== "N";

const [overs, setOvers] = useState({});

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

overs :
[
{
1, 'bowler1', [0, 2, 4, 1, 1, W, 6]
},

{
2, 'bowler2', [2, 1, 4, wd, N, 0, 1, W]
},

{
3, 'bowler1', [2, 1, 0, 0, 0, 1]
},

{
4, 'bowler3', [0, 0, 6, 0, 0, 1]
},

]