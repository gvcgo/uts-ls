import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioUnitParameterInfo{
    constructor();
    /**
     * @paramLabel name
     * @paramLabel unitName
     * @paramLabel clumpID
     * @paramLabel cfNameString
     * @paramLabel unit
     * @paramLabel minValue
     * @paramLabel maxValue
     * @paramLabel defaultValue
     * @paramLabel flags
     */
    constructor(name: [Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8, Swift.Int8], unitName: Swift.Unmanaged<CoreFoundation.CFString>, clumpID: Swift.UInt32, cfNameString: Swift.Unmanaged<CoreFoundation.CFString>, unit: AudioToolbox.AudioUnitParameterUnit, minValue: Swift.Float, maxValue: Swift.Float, defaultValue: Swift.Float, flags: AudioToolbox.AudioUnitParameterOptions);
}