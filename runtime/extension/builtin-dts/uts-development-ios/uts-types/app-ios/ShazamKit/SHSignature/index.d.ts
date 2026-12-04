import * as ObjectiveC from 'ObjectiveC';
import * as ShazamKit from 'ShazamKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that contains the opaque data and other information for a signature.
 */
export class SHSignature extends ObjectiveC.NSObject{
    /**
     * The duration of the audio you use to generate the signature.
     */
    duration: Swift.Double
    /**
     * The raw data for the signature.
     */
    dataRepresentation: Foundation.Data
    /**
     * Creates a signature object from raw data.
     * @paramLabel dataRepresentation
     */
    constructor(dataRepresentation: Foundation.Data);
    /**
     * Creates a signature object from raw data.
     */
    constructor();
}