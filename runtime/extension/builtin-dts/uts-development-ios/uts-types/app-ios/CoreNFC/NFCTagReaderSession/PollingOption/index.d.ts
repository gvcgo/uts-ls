import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';

export namespace NFCTagReaderSession{
    /**
     * Options that determine the type of tags that a reader session should detect during a polling sequence.
     */
    export class PollingOption{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * The option for detecting ISO 7816-compatible and MIFARE tags.
         */
        static iso14443: CoreNFC.NFCTagReaderSession.PollingOption
        /**
         * The option for detecting ISO 15693 tags.
         */
        static iso15693: CoreNFC.NFCTagReaderSession.PollingOption
        /**
         * The option for detecting FeliCa tags.
         */
        static iso18092: CoreNFC.NFCTagReaderSession.PollingOption
        static pace: CoreNFC.NFCTagReaderSession.PollingOption
    }
}