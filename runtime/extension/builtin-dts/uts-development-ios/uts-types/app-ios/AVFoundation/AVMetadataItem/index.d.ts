import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A metadata item for an audiovisual asset or one of its tracks.
 */
export class AVMetadataItem extends ObjectiveC.NSObject{
    /**
     * An identifier for a metadata item.
     */
    identifier: AVFoundation.AVMetadataIdentifier
    /**
     * The IETF BCP 47 (RFC 4646) language identifier of the metadata item.
     */
    extendedLanguageTag: Swift.String
    /**
     * The locale of the metadata item.
     */
    locale: Foundation.Locale
    /**
     * The timestamp of the metadata item.
     */
    time: CoreMedia.CMTime
    /**
     * The duration of the metadata item.
     */
    duration: CoreMedia.CMTime
    /**
     * The data type of the metadata item’s value.
     */
    dataType: Swift.String
    /**
     * The value of the metadata item.
     */
    value: Foundation.NSCopying
    /**
     * A dictionary of additional attributes for a metadata item.
     */
    extraAttributes: 
    /**
     * Creates a metadata item whose value loads on an on-demand basis only.
     */
    constructor();
    /**
     * The start date of the timed metadata.
     */
    startDate: Foundation.Date
    /**
     * The value of the metadata item as a string.
     */
    stringValue: Swift.String
    /**
     * The value of the metadata item as a number.
     */
    numberValue: Foundation.NSNumber
    /**
     * The value of the metadata item as a date.
     */
    dateValue: Foundation.Date
    /**
     * The value of the metadata item as a data value.
     */
    dataValue: Foundation.Data
    /**
     * Returns filtered metadata items.
     * @paramLabel from
     * @paramLabel filteredAndSortedAccordingToPreferredLanguages
     */
    static metadataItems(from: AVFoundation.AVMetadataItem[], filteredAndSortedAccordingToPreferredLanguages: Swift.String[]): AVFoundation.AVMetadataItem[];
    /**
     * Returns filtered metadata items.
     * @paramLabel from
     * @paramLabel filteredByIdentifier
     */
    static metadataItems(from: AVFoundation.AVMetadataItem[], filteredByIdentifier: AVFoundation.AVMetadataIdentifier): AVFoundation.AVMetadataItem[];
    /**
     * Returns filtered metadata items.
     * @paramLabel from
     * @paramLabel filteredBy
     */
    static metadataItems(from: AVFoundation.AVMetadataItem[], filteredBy: AVFoundation.AVMetadataItemFilter): AVFoundation.AVMetadataItem[];
    /**
     * Returns a metadata identifier for the specified key and key space.
     * @paramLabel forKey
     * @paramLabel keySpace
     */
    static identifier(forKey: any, keySpace: AVFoundation.AVMetadataKeySpace): AVFoundation.AVMetadataIdentifier;
    /**
     * Returns a metadata key space for the specified identifier.
     * @paramLabel forIdentifier
     */
    static keySpace(forIdentifier: AVFoundation.AVMetadataIdentifier): AVFoundation.AVMetadataKeySpace;
    /**
     * Returns a metadata key for the specified identifier.
     * @paramLabel forIdentifier
     */
    static key(forIdentifier: AVFoundation.AVMetadataIdentifier): any;
    /**
     * The key of the metadata item.
     */
    key: Foundation.NSCopying
    /**
     * The common key of the metadata item.
     */
    commonKey: AVFoundation.AVMetadataKey
    /**
     * The key space for the metadata item’s key.
     */
    keySpace: AVFoundation.AVMetadataKeySpace
    /**
     * Creates a metadata item whose value loads on an on-demand basis only.
     * @paramLabel propertiesOf
     * @paramLabel valueLoadingHandler
     */
    constructor(propertiesOf: AVFoundation.AVMetadataItem, valueLoadingHandler: (param0: (AVFoundation.AVMetadataItemValueRequest))=> void);
    /**
     * Returns filtered metadata items.
     * @paramLabel from
     * @paramLabel with
     */
    static metadataItems(from: AVFoundation.AVMetadataItem[], _with: Foundation.Locale): AVFoundation.AVMetadataItem[];
    /**
     * Returns filtered metadata items.
     * @paramLabel from
     * @paramLabel withKey
     * @paramLabel keySpace
     */
    static metadataItems(from: AVFoundation.AVMetadataItem[], withKey: any, keySpace: AVFoundation.AVMetadataKeySpace): AVFoundation.AVMetadataItem[];
}