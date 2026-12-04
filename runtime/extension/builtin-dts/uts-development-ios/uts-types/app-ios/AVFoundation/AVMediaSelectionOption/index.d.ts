import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a specific option for the presentation of media within a group of options.
 */
export class AVMediaSelectionOption extends ObjectiveC.NSObject{
    /**
     * The media type of the media data.
     */
    mediaType: AVFoundation.AVMediaType
    /**
     * The media sub-types of the media data associated with the option.
     */
    mediaSubTypes: Foundation.NSNumber[]
    /**
     * Returns a Boolean value that indicates whether the receiver has media with the given media characteristic.
     * @paramLabel _
     */
    hasMediaCharacteristic(param1: AVFoundation.AVMediaCharacteristic): Swift.Bool;
    /**
     * A Boolean value that indicates whether the media selection option is playable.
     */
    isPlayable: Swift.Bool
    /**
     * The IETF BCP 47 language tag associated with the option
     */
    extendedLanguageTag: Swift.String
    /**
     * The locale for which the media option was authored.
     */
    locale: Foundation.Locale
    /**
     * An array of metadata items for each common metadata key for which a value is available.
     */
    commonMetadata: AVFoundation.AVMetadataItem[]
    /**
     * The metadata formats that contain metadata associated with the option.
     */
    availableMetadataFormats: Swift.String[]
    /**
     * Returns an array of metadata items—one for each metadata item in the container of a given format.
     * @paramLabel forFormat
     */
    metadata(forFormat: Swift.String): AVFoundation.AVMetadataItem[];
    /**
     * Returns a media selection option associated with the receiver in a given group.
     * @paramLabel in
     */
    associatedMediaSelectionOption(_in: AVFoundation.AVMediaSelectionGroup): AVFoundation.AVMediaSelectionOption;
    /**
     * Returns a serializable property list that’s sufficient to identify the option within its group.
     */
    propertyList(): any;
    /**
     * Returns a string suitable for display using the specified locale.
     * @paramLabel with
     */
    displayName(_with: Foundation.Locale): Swift.String;
    /**
     * A string suitable for display using the current system locale.
     */
    displayName: Swift.String
    constructor();
}