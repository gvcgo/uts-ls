export * from "./ErrorCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreNFC from 'CoreNFC';

/**
 * An object representing the response from a single 
 command.
 */
export class NFCVASResponse extends ObjectiveC.NSObject{
    /**
     * A response APDU status code.
     */
    status: CoreNFC.NFCVASResponse.ErrorCode
    /**
     * A data object containing the VAS data.
     */
    vasData: Foundation.Data
    /**
     * A mobile token value.
     */
    mobileToken: Foundation.Data
    constructor();
}