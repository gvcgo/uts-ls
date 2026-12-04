import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * An object that encapsulates information about a persistable content decryption key request issued from a content key session.
 */
export class AVPersistableContentKeyRequest extends AVFoundation.AVContentKeyRequest{
    /**
     * Creates a persistable content key from the content key context data.
     * @paramLabel fromKeyVendorResponse
     * @paramLabel options
     */
    persistableContentKey(fromKeyVendorResponse: Foundation.Data, options: ): Foundation.Data;
    constructor();
}