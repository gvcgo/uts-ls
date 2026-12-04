import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';

export class NFCISO15693RequestFlag{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static dualSubCarriers: CoreNFC.NFCISO15693RequestFlag
    static highDataRate: CoreNFC.NFCISO15693RequestFlag
    static protocolExtension: CoreNFC.NFCISO15693RequestFlag
    static select: CoreNFC.NFCISO15693RequestFlag
    static address: CoreNFC.NFCISO15693RequestFlag
    static option: CoreNFC.NFCISO15693RequestFlag
    static commandSpecificBit8: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the subcarrier flag.
     */
    static RequestFlagDualSubCarriers: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the high data rate flag.
     */
    static RequestFlagHighDataRate: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the protocol extension flag.
     */
    static RequestFlagProtocolExtension: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the select flag.
     */
    static RequestFlagSelect: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the address flag.
     */
    static RequestFlagAddress: CoreNFC.NFCISO15693RequestFlag
    /**
     * A bit mask value that turns on the option flag.
     */
    static RequestFlagOption: CoreNFC.NFCISO15693RequestFlag
}