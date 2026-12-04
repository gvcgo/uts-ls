import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * A class that describes a hardware channel on the current device.
 */
export class AVAudioSessionChannelDescription extends ObjectiveC.NSObject{
    /**
     * The descriptive name for the channel.
     */
    channelName: Swift.String
    /**
     * The unique identifier (UID) for this channel’s owning port.
     */
    owningPortUID: Swift.String
    /**
     * The index of this channel in its owning port’s array of channels.
     */
    channelNumber: Swift.Int
    /**
     * A description of the physical location of this channel.
     */
    channelLabel: Swift.UInt32
    constructor();
}