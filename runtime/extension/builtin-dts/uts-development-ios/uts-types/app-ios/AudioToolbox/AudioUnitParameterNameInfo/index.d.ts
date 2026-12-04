import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioUnitParameterNameInfo{
    constructor();
    /**
     * @paramLabel inID
     * @paramLabel inDesiredLength
     * @paramLabel outName
     */
    constructor(inID: Swift.UInt32, inDesiredLength: Swift.Int32, outName: Swift.Unmanaged<CoreFoundation.CFString>);
}