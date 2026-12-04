import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The callback function and custom data for providing input-to-output sample mapping for an audio unit.
 */
export class AUInputSamplesInOutputCallbackStruct{
    /**
     * @paramLabel inputToOutputCallback
     * @paramLabel userData
     */
    constructor(inputToOutputCallback: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.Double, Swift.Double])=> void, userData: Swift.UnsafeMutableRawPointer);
}