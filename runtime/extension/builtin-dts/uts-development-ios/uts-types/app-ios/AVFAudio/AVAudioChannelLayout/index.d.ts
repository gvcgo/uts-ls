import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that describes the roles of a set of audio channels.
 */
export class AVAudioChannelLayout extends ObjectiveC.NSObject{
    /**
     * Creates an audio channel layout object from a layout tag.
     * @paramLabel layoutTag
     */
    constructor(layoutTag: Swift.UInt32);
    /**
     * Creates an audio channel layout object from a layout tag.
     * @paramLabel layout
     */
    constructor(layout: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>);
    /**
     * Indicates whether another audio channel layout is exactly equal to the current layout.
     * @paramLabel _
     */
    isEqual(param1: any): Swift.Bool;
    /**
     * The audio channel’s underlying layout tag.
     */
    layoutTag: Swift.UInt32
    /**
     * The underlying audio channel layout.
     */
    layout: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>
    /**
     * The number of channels of audio data.
     */
    channelCount: Swift.UInt32
}