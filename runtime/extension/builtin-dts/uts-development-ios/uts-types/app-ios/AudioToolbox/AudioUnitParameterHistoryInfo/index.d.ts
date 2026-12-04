import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The suggested update rate and history duration for parameters which have the 
 flag set.
 */
export class AudioUnitParameterHistoryInfo{
    constructor();
    /**
     * @paramLabel updatesPerSecond
     * @paramLabel historyDurationInSeconds
     */
    constructor(updatesPerSecond: Swift.Float, historyDurationInSeconds: Swift.Float);
}