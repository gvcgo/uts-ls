import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that defines a data source for an audio input or output, giving information such as the source’s name, location, and orientation.
 */
export class AVAudioSessionDataSourceDescription extends ObjectiveC.NSObject{
    /**
     * The system-assigned identifier for the data source.
     */
    dataSourceID: Foundation.NSNumber
    /**
     * A human-readable name for the data source.
     */
    dataSourceName: Swift.String
    /**
     * The location of the data source on the device.
     */
    location: AVFAudio.AVAudioSession.Location
    /**
     * The orientation of the data source relative to the device’s natural orientation.
     */
    orientation: AVFAudio.AVAudioSession.Orientation
    /**
     * The set of directivity configurations supported by the data source.
     */
    supportedPolarPatterns: AVFAudio.AVAudioSession.PolarPattern[]
    /**
     * The data source’s active polar pattern.
     */
    selectedPolarPattern: AVFAudio.AVAudioSession.PolarPattern
    /**
     * The preferred directivity configuration for the data source.
     */
    preferredPolarPattern: AVFAudio.AVAudioSession.PolarPattern
    /**
     * Selects the preferred directivity configuration for the data source.
     * @paramLabel _
     */
    setPreferredPolarPattern(param1: AVFAudio.AVAudioSession.PolarPattern): void;
    constructor();
}