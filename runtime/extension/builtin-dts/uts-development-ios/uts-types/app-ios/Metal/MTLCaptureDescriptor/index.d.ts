import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';

/**
 * A configuration for a Metal capture session.
 */
export class MTLCaptureDescriptor extends ObjectiveC.NSObject{
    /**
     * The object whose contents should be captured.
     */
    captureObject: any
    /**
     * The destination for any captured command data.
     */
    destination: Metal.MTLCaptureDestination
    /**
     * A URL for a file to write the capture data into.
     */
    outputURL: Foundation.URL
    constructor();
}