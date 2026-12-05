import test from "node:test";
import assert from "node:assert/strict";
import {permitsCoverCommand} from "../lab/src/window-guard.js";
import {protectNative,dashboardUsesGuard} from "../src/native-storage.js";
const c={entity:"cover.office",block_close_if_open:true,window_sensor:"binary_sensor.window"};
test("window interlock checks the HA service and last reported HA position",()=>{
  for(const window of ["on","unknown","unavailable",undefined,"off"]){
    for(const current of [0,50,100,null,undefined]){
      const states={[c.entity]:{state:"open",attributes:{current_position:current}},[c.window_sensor]:{state:window}};
      for(const position of [0,25,50,75,100]){
        assert.equal(permitsCoverCommand(c,states,"set_cover_position",position),window==="off" || position===100 || current!=null && position>=current);
      }
      assert.equal(permitsCoverCommand(c,states,"close_cover"),window==="off");
      assert.ok(permitsCoverCommand(c,states,"open_cover") && permitsCoverCommand(c,states,"stop_cover"));
      assert.ok(permitsCoverCommand({...c,block_close_if_open:false},states,"close_cover"));
    }
  }
});
test("existing nested HA actions get one guard; removing the guard restores the original",()=>{
  const base={variables:{},conditions:[{condition:"template",value_template:"{{ true }}"}],triggers:[],actions:[{choose:[{conditions:[],sequence:[{if:[],then:[{action:"cover.close_cover"}]}]}]}]};
  const config=structuredClone(base);
  protectNative(config,c.entity,c.window_sensor);
  const once=structuredClone(config);protectNative(config,c.entity,c.window_sensor);assert.deepEqual(config,once);
  assert.equal(config.actions[1].choose[0].sequence[0].then[0].condition,"template");
  protectNative(config,c.entity,null);assert.deepEqual(config,base);
});
test("background migration requires a saved card or group member with matching protection",()=>{
  const dash={views:[{cards:[{type:"custom:modern-shutter",...c,entities:[{entity:c.entity}]}]}]};
  assert.ok(dashboardUsesGuard(dash,c.entity,c.window_sensor));
  assert.ok(!dashboardUsesGuard(dash,c.entity,"binary_sensor.other"));
});
