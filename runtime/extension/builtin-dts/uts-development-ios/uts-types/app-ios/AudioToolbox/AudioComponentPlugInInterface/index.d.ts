import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioComponentPlugInInterface{
    /**
     * @paramLabel Open
     * @paramLabel Close
     * @paramLabel Lookup
     * @paramLabel reserved
     */
    constructor(Open: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer])=> Swift.Int32, Close: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.Int32, Lookup: (param0: (Swift.Int16))=> Swift.OpaquePointer, reserved: Swift.UnsafeMutableRawPointer);
}