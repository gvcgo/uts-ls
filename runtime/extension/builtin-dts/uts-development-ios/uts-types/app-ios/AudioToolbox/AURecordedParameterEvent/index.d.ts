import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An event recording the changing of a parameter at a particular host time.
 */
export class AURecordedParameterEvent{
    constructor();
    /**
     * @paramLabel hostTime
     * @paramLabel address
     * @paramLabel value
     */
    constructor(hostTime: Swift.UInt64, address: Swift.UInt64, value: Swift.Float);
}