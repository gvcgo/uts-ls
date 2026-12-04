import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A message that describes the change to an object property.
 */
export class MIDIObjectPropertyChangeNotification{
    /**
     * @paramLabel messageID
     * @paramLabel messageSize
     * @paramLabel object
     * @paramLabel objectType
     * @paramLabel propertyName
     */
    constructor(messageID: CoreMIDI.MIDINotificationMessageID, messageSize: Swift.UInt32, object: Swift.UInt32, objectType: CoreMIDI.MIDIObjectType, propertyName: Swift.Unmanaged<CoreFoundation.CFString>);
}