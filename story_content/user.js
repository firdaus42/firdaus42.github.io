function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5g3mMPc6WTk":
        Script1();
        break;
      case "6lftKjaI7tV":
        Script2();
        break;
      case "6Pj0WluJUBb":
        Script3();
        break;
      case "6302Y6zI5yq":
        Script4();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  const target = object('6r1C4Gar7qN');
const duration = 750;
const easing = 'ease-out';
const id = '5sqiuwSWHUp';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('5ZR5Te2pR1t');
const duration = 750;
const easing = 'ease-out';
const id = '65CHH3LBpwi';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6i9ZeBXCrci');
const duration = 750;
const easing = 'ease-out';
const id = '5w3pjzsgVUM';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('5sPtosh0Kd9');
const duration = 750;
const easing = 'ease-out';
const id = '6cs46mZgLSc';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

};
