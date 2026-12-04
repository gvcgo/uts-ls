import * as CoreNFC from 'CoreNFC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An interface for interacting with an ISO 7816 tag.
 */
export interface NFCISO7816Tag<NFCISO7816Tag> extends NFCNDEFTag, NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * A hexadecimal string of the application identifier for the tag selected by the reader session when discovering new tags.
     */
    initialSelectedAID: Swift.String
    /**
     * The unique hardware identifier of the tag.
     */
    identifier: Foundation.Data
    /**
     * The historical bytes extracted from the Type A Answer To Select response.
     */
    historicalBytes: Foundation.Data
    /**
     * The application data bytes extracted from the Type B Answer To Request response.
     */
    applicationData: Foundation.Data
    /**
     * A Boolean value that indicates whether the application data follows proprietary data coding.
     */
    proprietaryApplicationDataCoding: Swift.Bool
    /**
     * Sends an application protocol data unit (APDU) to the tag and receives a response APDU.
     * @paramLabel apdu
     * @paramLabel completionHandler
     */
    sendCommand<NFCISO7816Tag>(apdu: CoreNFC.NFCISO7816APDU, completionHandler: (param0: [Foundation.Data, Swift.UInt8, Swift.UInt8, Error])=> void): void;
    /**
     * Sends an application protocol data unit (APDU) to the tag and receives a response APDU.
     * @paramLabel apdu
     */
    sendCommand<NFCISO7816Tag>(apdu: CoreNFC.NFCISO7816APDU): [Foundation.Data, Swift.UInt8, Swift.UInt8];
    /**
     * Sends an application protocol data unit (APDU) to the tag and receives a response APDU.
     * @paramLabel apdu
     * @paramLabel resultHandler
     */
    sendCommand<NFCISO7816Tag>(apdu: CoreNFC.NFCISO7816APDU, resultHandler: (param0: (Swift.Result<CoreNFC.NFCISO7816ResponseAPDU, Error>))=> void): void;
    /**
     * Sends an application protocol data unit (APDU) to the tag and receives a response APDU.
     * @paramLabel apdu
     */
    sendCommand<NFCISO7816Tag>(apdu: CoreNFC.NFCISO7816APDU): CoreNFC.NFCISO7816ResponseAPDU;
}