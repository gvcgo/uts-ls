import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreNFC from 'CoreNFC';

/**
 * An interface for interacting with a MIFARE® tag.
 */
export interface NFCMiFareTag<NFCMiFareTag> extends NFCNDEFTag, NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * The MIFARE product family identifier for the tag.
     */
    mifareFamily: CoreNFC.NFCMiFareFamily
    /**
     * The unique hardware identifier of the tag.
     */
    identifier: Foundation.Data
    /**
     * The historical bytes extracted from an Answer To Select response.
     */
    historicalBytes: Foundation.Data
    /**
     * Sends a native MIFARE command to the tag.
     * @paramLabel commandPacket
     * @paramLabel completionHandler
     */
    sendMiFareCommand<NFCMiFareTag>(commandPacket: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends a native MIFARE command to the tag.
     * @paramLabel commandPacket
     */
    sendMiFareCommand<NFCMiFareTag>(commandPacket: Foundation.Data): Foundation.Data;
    /**
     * Sends an ISO 7816 command APDU to the tag and receives a response APDU.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    sendMiFareISO7816Command<NFCMiFareTag>(param1: CoreNFC.NFCISO7816APDU, completionHandler: (param0: [Foundation.Data, Swift.UInt8, Swift.UInt8, Error])=> void): void;
    /**
     * Sends an ISO 7816 command APDU to the tag and receives a response APDU.
     * @paramLabel _
     */
    sendMiFareISO7816Command<NFCMiFareTag>(param1: CoreNFC.NFCISO7816APDU): [Foundation.Data, Swift.UInt8, Swift.UInt8];
    /**
     * Sends a native MIFARE command to the tag.
     * @paramLabel commandPacket
     * @paramLabel resultHandler
     */
    sendMiFareCommand<NFCMiFareTag>(commandPacket: Foundation.Data, resultHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * Sends an ISO 7816 command APDU to the tag and receives a response APDU.
     * @paramLabel _
     * @paramLabel resultHandler
     */
    sendMiFareISO7816Command<NFCMiFareTag>(param1: CoreNFC.NFCISO7816APDU, resultHandler: (param0: (Swift.Result<CoreNFC.NFCISO7816ResponseAPDU, Error>))=> void): void;
    /**
     * Sends an ISO 7816 command APDU to the tag and receives a response APDU.
     * @paramLabel _
     */
    sendMiFareISO7816Command<NFCMiFareTag>(param1: CoreNFC.NFCISO7816APDU): CoreNFC.NFCISO7816ResponseAPDU;
}