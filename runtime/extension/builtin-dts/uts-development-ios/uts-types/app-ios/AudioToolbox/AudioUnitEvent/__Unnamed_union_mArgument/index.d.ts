import * as AudioToolbox from 'AudioToolbox';

export namespace AudioUnitEvent{
    export class __Unnamed_union_mArgument{
        /**
         * @paramLabel mParameter
         */
        constructor(mParameter: AudioToolbox.AudioUnitParameter);
        /**
         * @paramLabel mProperty
         */
        constructor(mProperty: AudioToolbox.AudioUnitProperty);
        constructor();
    }
}