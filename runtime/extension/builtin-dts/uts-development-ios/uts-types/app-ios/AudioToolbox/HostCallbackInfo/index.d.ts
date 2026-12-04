import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The time- and transport-related callback functions for an audio unit.
 */
export class HostCallbackInfo{
    constructor();
    /**
     * @paramLabel hostUserData
     * @paramLabel beatAndTempoProc
     * @paramLabel musicalTimeLocationProc
     * @paramLabel transportStateProc
     * @paramLabel transportStateProc2
     */
    constructor(hostUserData: Swift.UnsafeMutableRawPointer, beatAndTempoProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Int32, musicalTimeLocationProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Swift.UInt32>, Swift.UnsafeMutablePointer<Swift.Float>, Swift.UnsafeMutablePointer<Swift.UInt32>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Int32, transportStateProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Int32, transportStateProc2: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Int32);
}