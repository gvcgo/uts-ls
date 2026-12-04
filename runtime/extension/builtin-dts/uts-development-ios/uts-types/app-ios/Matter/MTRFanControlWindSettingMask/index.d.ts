import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRFanControlWindSettingMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static sleepWind: Matter.MTRFanControlWindSettingMask
    static naturalWind: Matter.MTRFanControlWindSettingMask
}