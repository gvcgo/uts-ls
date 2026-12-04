import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';

/**
 * An NFC NDEF message consisting of an array of payload records.
 */
export class NFCNDEFMessage extends ObjectiveC.NSObject{
    /**
     * An array of records for the message.
     */
    records: CoreNFC.NFCNDEFPayload[]
    /**
     * The length, in bytes, of the NDEF message when stored on an NFC tag.
     */
    length: Swift.Int
    /**
     * Creates an NDEF message from raw data representing the message.
     * @paramLabel records
     */
    constructor(records: CoreNFC.NFCNDEFPayload[]);
    /**
     * Creates an NDEF message from raw data representing the message.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
}