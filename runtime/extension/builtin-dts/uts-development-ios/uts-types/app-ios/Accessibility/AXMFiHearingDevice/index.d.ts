export * from "./Ear"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Accessibility from 'Accessibility';

export class AXMFiHearingDevice{
    /**
     * @paramLabel _reserved
     */
    constructor(_reserved: Swift.UnsafeMutableRawPointer);
    static streamingEar(): Accessibility.AXMFiHearingDevice.Ear;
    static streamingEarDidChangeNotification: Foundation.NSNotification.Name
    static supportsBidirectionalStreaming(): Swift.Bool;
    static pairedDeviceIdentifiers(): Foundation.UUID[];
    static pairedUUIDsDidChangeNotification: Foundation.NSNotification.Name
}