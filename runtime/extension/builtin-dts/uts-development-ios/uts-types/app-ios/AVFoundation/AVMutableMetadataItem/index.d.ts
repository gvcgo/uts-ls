import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable metadata item for an audiovisual asset or for one of its tracks.
 */
export class AVMutableMetadataItem extends AVFoundation.AVMetadataItem{
    /**
     * Indicates the identifier of the metadata item.
     */
    identifier: AVFoundation.AVMetadataIdentifier
    /**
     * The IETF BCP 47 (RFC 4646) language identifier of the metadata item.
     */
    extendedLanguageTag: Swift.String
    /**
     * The locale for a mutable metadata item.
     */
    locale: Foundation.Locale
    /**
     * The timestamp for a mutable metadata item.
     */
    time: CoreMedia.CMTime
    /**
     * The duration of a mutable metadata item.
     */
    duration: CoreMedia.CMTime
    /**
     * The data type of the metadata item’s value.
     */
    dataType: Swift.String
    /**
     * The value for the mutable metadata item.
     */
    value: Foundation.NSCopying
    /**
     * A dictionary of additional attributes for a metadata item.
     */
    extraAttributes: 
    constructor();
    /**
     * The start date of the timed metadata.
     */
    startDate: Foundation.Date
    /**
     * The key space of the metadata item’s key.
     */
    keySpace: AVFoundation.AVMetadataKeySpace
    /**
     * The key for a mutable metadata item.
     */
    key: Foundation.NSCopying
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
}