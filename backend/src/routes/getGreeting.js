const GREETINGS = [
    "Hey Ahgase! Let's fly high 💚",
    "You’re doing great — Just Right 😉",
    "Keep calm and listen to Got7 🎶",
    "Hard Carry-ing the day!",
    "Fly high, Ahgase! 🕊️",
];
  
module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
    });
};
