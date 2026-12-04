import * as Darwin from 'Darwin';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A request to asynchronously transmit a single System Exclusive (SysEx) event to a destination.
 */
export class MIDISysexSendRequest{
    /**
     * @paramLabel destination
     * @paramLabel data
     * @paramLabel bytesToSend
     * @paramLabel complete
     * @paramLabel reserved
     * @paramLabel completionProc
     * @paramLabel completionRefCon
     */
    constructor(destination: Swift.UInt32, data: Swift.UnsafePointer<Swift.UInt8>, bytesToSend: Swift.UInt32, complete: Darwin.DarwinBoolean, reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8], completionProc: (param0: (Swift.UnsafeMutablePointer<CoreMIDI.MIDISysexSendRequest>))=> void, completionRefCon: Swift.UnsafeMutableRawPointer);
}