import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A string representation of a parameter’s value.
 */
export class AudioUnitParameterStringFromValue{
    /**
     * @paramLabel inParamID
     * @paramLabel inValue
     * @paramLabel outString
     */
    constructor(inParamID: Swift.UInt32, inValue: Swift.UnsafePointer<Swift.Float>, outString: Swift.Unmanaged<CoreFoundation.CFString>);
}