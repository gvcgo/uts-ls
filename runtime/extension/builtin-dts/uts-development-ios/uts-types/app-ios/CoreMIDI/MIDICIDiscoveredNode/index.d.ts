import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

/**
 * A discovered MIDI-CI node that represents a MIDI source and destination that respond to capability inquiries.
 */
export class MIDICIDiscoveredNode extends ObjectiveC.NSObject{
    /**
     * The node’s MIDI destination.
     */
    destination: Swift.UInt32
    /**
     * The available MIDI-CI device information.
     */
    deviceInfo: CoreMIDI.MIDICIDeviceInfo
    /**
     * A Boolean value that indicates whether this node supports MIDI-CI profiles.
     */
    supportsProfiles: Swift.Bool
    /**
     * A Boolean value that indicates whether this node supports MIDI-CI properties.
     */
    supportsProperties: Swift.Bool
    /**
     * The maximum size of a System Exclusive (SysEx) message this node supports.
     */
    maximumSysExSize: Foundation.NSNumber
}