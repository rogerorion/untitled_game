'use strict';
// Four-direction walk v02. Other versions share only the offline export path.
const {front}=require('./walk-front-v02.cjs');
const {side}=require('./walk-side-v02.cjs');
const {back}=require('./walk-back-v02.cjs');
require('./walk-study.cjs')('v02',{front,side,back});
