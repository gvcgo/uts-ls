import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that responds to a request to load the value of a metadata item.
 */
export class AVMetadataItemValueRequest extends ObjectiveC.NSObject{
    /**
     * The metadata item to request a value for.
     */
    metadataItem: AVFoundation.AVMetadataItem
    /**
     * Returns an error when the system fails to load the value.
     * @paramLabel value
     */
    respond(value: Foundation.NSCopying): void;
    /**
     * Returns an error when the system fails to load the value.
     * @paramLabel error
     */
    respond(error: Error): void;
    constructor();
}