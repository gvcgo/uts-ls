import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A callback used to provide input to an audio unit.
 */
export class AUNodeRenderCallback{
    constructor();
    /**
     * @paramLabel destNode
     * @paramLabel destInputNumber
     * @paramLabel cback
     */
    constructor(destNode: Swift.Int32, destInputNumber: Swift.UInt32, cback: AudioToolbox.AURenderCallbackStruct);
}