const test=require("node:test"); const assert=require("node:assert"); const L=require("./logic.js");
test("wrapHue",()=>{assert.strictEqual(L.wrapHue(370),10);assert.strictEqual(L.wrapHue(-10),350);});
test("clampSaturation",()=>{assert.strictEqual(L.clampSaturation(120),100);assert.strictEqual(L.clampSaturation(-5),0);});
test("segmentAngle/connectionDistance",()=>{assert.ok(Math.abs(L.segmentAngle(4)-Math.PI/2)<1e-9);assert.strictEqual(L.connectionDistance(0.5),100);});
