import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A message that describes a system state change.
 */
export class MIDINotification{
    constructor();
    /**
     * @paramLabel messageID
     * @paramLabel messageSize
     */
    constructor(messageID: CoreMIDI.MIDINotificationMessageID, messageSize: Swift.UInt32);
}