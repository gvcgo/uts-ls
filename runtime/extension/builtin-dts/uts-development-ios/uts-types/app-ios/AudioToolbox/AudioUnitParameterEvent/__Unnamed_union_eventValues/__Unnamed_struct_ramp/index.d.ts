import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export namespace AudioUnitParameterEvent{
    export namespace __Unnamed_union_eventValues{
        export class __Unnamed_struct_ramp{
            constructor();
            /**
             * @paramLabel startBufferOffset
             * @paramLabel durationInFrames
             * @paramLabel startValue
             * @paramLabel endValue
             */
            constructor(startBufferOffset: Swift.Int32, durationInFrames: Swift.UInt32, startValue: Swift.Float, endValue: Swift.Float);
        }
    }
}