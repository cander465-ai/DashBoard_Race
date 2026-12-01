
app.use(express.static('views'));

const { simulate } = require("./dataService");

async function getChallenger() {
  return simulate(["Sukuna Challenges Gojo", "Gojo challenged Sukuna"], 800);
}
async function getDomain(){
    return simulate(["Infinte Void","Malevolant Shrine"],1200)
}
async function getEnding() {
    return simulate(["Satoru Gojo Has Won","Ryomen Sukuna Has Won"],1500)
}

