import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A parameter's value based on a string representation of the value.
 */
export class AudioUnitParameterValueFromString{
    /**
     * @paramLabel inParamID
     * @paramLabel inString
     * @paramLabel outValue
     */
    constructor(inParamID: Swift.UInt32, inString: Swift.Unmanaged<CoreFoundation.CFString>, outValue: Swift.Float);
}