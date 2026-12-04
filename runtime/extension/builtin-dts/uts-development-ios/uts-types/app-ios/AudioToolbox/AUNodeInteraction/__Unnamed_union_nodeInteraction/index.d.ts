import * as AudioToolbox from 'AudioToolbox';

export namespace AUNodeInteraction{
    export class __Unnamed_union_nodeInteraction{
        /**
         * @paramLabel connection
         */
        constructor(connection: AudioToolbox.AudioUnitNodeConnection);
        /**
         * @paramLabel inputCallback
         */
        constructor(inputCallback: AudioToolbox.AUNodeRenderCallback);
        constructor();
    }
}