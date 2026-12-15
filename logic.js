// Pure helpers shared by browser and Node tests.
(function (root, factory) { const api=factory(); if (typeof module!=="undefined"&&module.exports) module.exports=api; root.KaleidoLogic=api; })(typeof self!=="undefined"?self:this, function () {
  const wrapHue=h=>((h%360)+360)%360;
  const clampSaturation=s=>Math.max(0,Math.min(100,s));
  const segmentAngle=n=>(Math.PI*2)/n;
  const connectionDistance=c=>50+c*100;
  return {wrapHue,clampSaturation,segmentAngle,connectionDistance};
});
