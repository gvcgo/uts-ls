import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';

export class NFCISO15693ResponseFlag{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static error: CoreNFC.NFCISO15693ResponseFlag
    static responseBufferValid: CoreNFC.NFCISO15693ResponseFlag
    static finalResponse: CoreNFC.NFCISO15693ResponseFlag
    static protocolExtension: CoreNFC.NFCISO15693ResponseFlag
    static blockSecurityStatusBit5: CoreNFC.NFCISO15693ResponseFlag
    static blockSecurityStatusBit6: CoreNFC.NFCISO15693ResponseFlag
    static waitTimeExtension: CoreNFC.NFCISO15693ResponseFlag
}