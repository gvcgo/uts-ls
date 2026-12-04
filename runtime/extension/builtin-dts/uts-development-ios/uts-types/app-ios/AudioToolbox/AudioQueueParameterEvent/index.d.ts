import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Specifies an audio queue parameter and associated value.
 */
export class AudioQueueParameterEvent{
    constructor();
    /**
     * @paramLabel mID
     * @paramLabel mValue
     */
    constructor(mID: Swift.UInt32, mValue: Swift.Float);
}