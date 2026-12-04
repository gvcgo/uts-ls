import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFFormatFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static linearPCMFormatFlagIsFloat: AudioToolbox.CAFFormatFlags
    static linearPCMFormatFlagIsLittleEndian: AudioToolbox.CAFFormatFlags
}