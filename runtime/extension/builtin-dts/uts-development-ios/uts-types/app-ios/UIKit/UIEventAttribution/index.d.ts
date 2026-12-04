import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that contains event attribution information for Private Click Measurement.
 */
export class UIEventAttribution extends ObjectiveC.NSObject{
    /**
     * A number that identifies the source of the attribution.
     */
    sourceIdentifier: Swift.UInt8
    /**
     * The destination URL to attribute.
     */
    destinationURL: Foundation.URL
    /**
     * The URL that receives attribution data.
     */
    reportEndpoint: Foundation.URL
    /**
     * A string describing the source tapped to launch the external link.
     */
    sourceDescription: Swift.String
    /**
     * The entity that purchased the ad or content.
     */
    purchaser: Swift.String
    /**
     * Initializes a new event attribution object.
     * @paramLabel sourceIdentifier
     * @paramLabel destinationURL
     * @paramLabel sourceDescription
     * @paramLabel purchaser
     */
    constructor(sourceIdentifier: Swift.UInt8, destinationURL: Foundation.URL, sourceDescription: Swift.String, purchaser: Swift.String);
}