export * from "./__Unnamed_struct_immediate"
export * from "./__Unnamed_struct_ramp"

import * as AudioToolbox from 'AudioToolbox';

export namespace AudioUnitParameterEvent{
    export class __Unnamed_union_eventValues{
        /**
         * @paramLabel ramp
         */
        constructor(ramp: AudioToolbox.AudioUnitParameterEvent.__Unnamed_union_eventValues.__Unnamed_struct_ramp);
        /**
         * @paramLabel immediate
         */
        constructor(immediate: AudioToolbox.AudioUnitParameterEvent.__Unnamed_union_eventValues.__Unnamed_struct_immediate);
        constructor();
    }
}