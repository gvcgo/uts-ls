import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object containing the response from the tag.
 */
export class NFCISO7816ResponseAPDU{
    /**
     * The SW1 command-processing status byte.
     */
    statusWord1: Swift.UInt8
    /**
     * The SW2 command-processing status byte.
     */
    statusWord2: Swift.UInt8
    /**
     * A data object that contains the response data.
     */
    payload: Foundation.Data
}