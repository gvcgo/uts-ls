import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreNFC from 'CoreNFC';

/**
 * A payload record in an NFC NDEF message.
 */
export class NFCNDEFPayload extends ObjectiveC.NSObject{
    /**
     * The Type Name Format field of the payload, as defined by the NDEF specification.
     */
    typeNameFormat: CoreNFC.NFCTypeNameFormat
    /**
     * The type of the payload, as defined by the NDEF specification.
     */
    type: Foundation.Data
    /**
     * The identifier of the payload, as defined by the NDEF specification.
     */
    identifier: Foundation.Data
    /**
     * The payload, as defined by the NDEF specification.
     */
    payload: Foundation.Data
    /**
     * Creates a payload record with the specified format, type, identifier, payload data, and data chunk size.
     * @paramLabel format
     * @paramLabel type
     * @paramLabel identifier
     * @paramLabel payload
     */
    constructor(format: CoreNFC.NFCTypeNameFormat, type: Foundation.Data, identifier: Foundation.Data, payload: Foundation.Data);
    /**
     * Creates a payload record with the specified format, type, identifier, payload data, and data chunk size.
     * @paramLabel format
     * @paramLabel type
     * @paramLabel identifier
     * @paramLabel payload
     * @paramLabel chunkSize
     */
    constructor(format: CoreNFC.NFCTypeNameFormat, type: Foundation.Data, identifier: Foundation.Data, payload: Foundation.Data, chunkSize: Swift.Int);
    /**
     * Returns the URL of a valid Well Known Type URI payload.
     * @paramLabel string
     */
    static wellKnownTypeURIPayload(_string: Swift.String): NFCNDEFPayload;
    /**
     * Returns the URL of a valid Well Known Type URI payload.
     * @paramLabel url
     */
    static wellKnownTypeURIPayload(url: Foundation.URL): NFCNDEFPayload;
    /**
     * Returns the text and locale of a valid Well Known Type Text payload.
     * @paramLabel string
     * @paramLabel locale
     */
    static wellKnownTypeTextPayload(_string: Swift.String, locale: Foundation.Locale): NFCNDEFPayload;
    /**
     * Creates a payload record with text.
     * @paramLabel string
     * @paramLabel locale
     */
    static wellKnowTypeTextPayload(_string: Swift.String, locale: Foundation.Locale): NFCNDEFPayload;
    /**
     * Returns the URL of a valid Well Known Type URI payload.
     */
    wellKnownTypeURIPayload(): Foundation.URL;
    /**
     * Returns the text and locale of a valid Well Known Type Text payload.
     */
    wellKnownTypeTextPayload(): [Swift.String, Foundation.Locale];
}