import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A message that describes the addition or removal of an object.
 */
export class MIDIObjectAddRemoveNotification{
    constructor();
    /**
     * @paramLabel messageID
     * @paramLabel messageSize
     * @paramLabel parent
     * @paramLabel parentType
     * @paramLabel child
     * @paramLabel childType
     */
    constructor(messageID: CoreMIDI.MIDINotificationMessageID, messageSize: Swift.UInt32, parent: Swift.UInt32, parentType: CoreMIDI.MIDIObjectType, child: Swift.UInt32, childType: CoreMIDI.MIDIObjectType);
}