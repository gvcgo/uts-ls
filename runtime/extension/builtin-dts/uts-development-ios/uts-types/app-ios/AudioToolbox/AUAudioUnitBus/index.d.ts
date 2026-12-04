import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';

/**
 * The 
 class defines an input or output connection point on an audio unit.
 */
export class AUAudioUnitBus extends ObjectiveC.NSObject{
    shouldAllocateBuffer: Swift.Bool
    /**
     * Determines whether the bus is active.
     */
    isEnabled: Swift.Bool
    /**
     * A name for the bus.
     */
    name: Swift.String
    /**
     * The index of this bus in its containing array.
     */
    index: Swift.Int
    /**
     * The bus type.
     */
    busType: AudioToolbox.AUAudioUnitBusType
    /**
     * The audio unit that owns the bus.
     */
    ownerAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * An array of audio channel layout tags.
     */
    supportedChannelLayoutTags: Foundation.NSNumber[]
    /**
     * Information about latency in the audio unit’s processing context.
     */
    contextPresentationLatency: Swift.Double
    /**
     * Initializes a bus object with a specific format.
     */
    constructor();
    /**
     * An array of numbers indicating the supported number of channels for this bus.
     */
    supportedChannelCounts: Foundation.NSNumber[]
    /**
     * The maximum number of channels supported for this bus.
     */
    maximumChannelCount: Swift.UInt32
}