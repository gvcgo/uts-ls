import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * Constants that define the audio channel flags of an audio channel description.
 */
export class AudioChannelFlags{
    /**
     * Creates a audio channel flags structure with a unsigned integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that indicates the channel uses the speaker position’s cartesian coordinates.
     */
    static rectangularCoordinates: CoreAudioTypes.AudioChannelFlags
    /**
     * A flag that indicates the channel uses the speaker position’s spherical coordinates.
     */
    static sphericalCoordinates: CoreAudioTypes.AudioChannelFlags
    /**
     * A flag that indicates that unit values are in meters.
     */
    static meters: CoreAudioTypes.AudioChannelFlags
}