import * as ObjectiveC from 'ObjectiveC';
import * as CoreNFC from 'CoreNFC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object representing an ISO 7816 application protocol data unit (APDU).
 */
export class NFCISO7816APDU extends ObjectiveC.NSObject{
    /**
     * The value of the instruction class (CLA) byte.
     */
    instructionClass: Swift.UInt8
    /**
     * The value of the instruction code (INS) byte.
     */
    instructionCode: Swift.UInt8
    /**
     * The value of the P1 parameter byte.
     */
    p1Parameter: Swift.UInt8
    /**
     * The value of the P2 parameter byte.
     */
    p2Parameter: Swift.UInt8
    /**
     * The data to transmit.
     */
    data: Foundation.Data
    /**
     * The expected response data length (Le) in bytes.
     */
    expectedResponseLength: Swift.Int
    /**
     * Creates an APDU object with the data buffer containing the full APDU.
     * @paramLabel instructionClass
     * @paramLabel instructionCode
     * @paramLabel p1Parameter
     * @paramLabel p2Parameter
     * @paramLabel data
     * @paramLabel expectedResponseLength
     */
    constructor(instructionClass: Swift.UInt8, instructionCode: Swift.UInt8, p1Parameter: Swift.UInt8, p2Parameter: Swift.UInt8, data: Foundation.Data, expectedResponseLength: Swift.Int);
    /**
     * Creates an APDU object with the data buffer containing the full APDU.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
}