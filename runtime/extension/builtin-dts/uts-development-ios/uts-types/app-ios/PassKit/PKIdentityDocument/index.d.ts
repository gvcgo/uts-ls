import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object that represents the response to a request.
 */
export class PKIdentityDocument extends ObjectiveC.NSObject{
    /**
     * An encrypted data object that contains the document information and metadata to associate with a request.
     */
    encryptedData: Foundation.Data
}