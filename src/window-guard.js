// HA cover positions increase toward fully open. Evaluate the final service after inversion.
export function permitsCoverCommand(config,states,service,position){
  const window=states[config.window_sensor];
  if(!config.block_close_if_open || window?.state==="off")return true;
  if(service==="close_cover")return false;
  if(service!=="set_cover_position")return true;
  if(position===100)return true;
  const cover=states[config.entity],current=cover?.attributes?.current_position;
  return !["unknown","unavailable"].includes(cover?.state) && Number.isFinite(current) && current>=0 && current<=100 && position>=current;
}
