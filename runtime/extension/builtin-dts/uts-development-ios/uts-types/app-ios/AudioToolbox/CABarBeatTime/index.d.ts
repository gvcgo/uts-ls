import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CABarBeatTime{
    constructor();
    /**
     * @paramLabel bar
     * @paramLabel beat
     * @paramLabel subbeat
     * @paramLabel subbeatDivisor
     * @paramLabel reserved
     */
    constructor(bar: Swift.Int32, beat: Swift.UInt16, subbeat: Swift.UInt16, subbeatDivisor: Swift.UInt16, reserved: Swift.UInt16);
}