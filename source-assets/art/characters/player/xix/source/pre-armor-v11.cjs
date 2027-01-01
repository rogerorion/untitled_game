'use strict';
// Freeze the v14 idle and v05 gait as inputs to all pre-publication studies.
// Never read back the updated atlas when rebuilding the armor from source.
const path=require('node:path');
const file=name=>path.join(__dirname,'../history/pre-armor-v11',name);
const idle=require(file('CHR_XIX_IDLE.json'));
const walk=require(file('CHR_XIX_WALK.json'));
module.exports={file,idle,walk};
