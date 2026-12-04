import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFRegionFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static loopEnable: AudioToolbox.CAFRegionFlags
    static playForward: AudioToolbox.CAFRegionFlags
    static playBackward: AudioToolbox.CAFRegionFlags
}