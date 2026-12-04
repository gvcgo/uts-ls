import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A general I/O error notification.
 */
export class MIDIIOErrorNotification{
    constructor();
    /**
     * @paramLabel messageID
     * @paramLabel messageSize
     * @paramLabel driverDevice
     * @paramLabel errorCode
     */
    constructor(messageID: CoreMIDI.MIDINotificationMessageID, messageSize: Swift.UInt32, driverDevice: Swift.UInt32, errorCode: Swift.Int32);
}