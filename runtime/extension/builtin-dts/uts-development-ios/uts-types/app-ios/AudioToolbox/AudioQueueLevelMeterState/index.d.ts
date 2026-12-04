import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Specifies the current level metering information for one channel of an audio queue.
 */
export class AudioQueueLevelMeterState{
    constructor();
    /**
     * @paramLabel mAveragePower
     * @paramLabel mPeakPower
     */
    constructor(mAveragePower: Swift.Float, mPeakPower: Swift.Float);
}