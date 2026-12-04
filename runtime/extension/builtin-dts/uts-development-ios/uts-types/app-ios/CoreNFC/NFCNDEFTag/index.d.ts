import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';

/**
 * An interface for interacting with an NDEF tag.
 */
export interface NFCNDEFTag<NFCNDEFTag> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * A Boolean value that determines whether the NDEF tag is available in the current reader session.
     */
    isAvailable: Swift.Bool
    /**
     * Asks the reader session for the NDEF support status of the tag.
     * @paramLabel completionHandler
     */
    queryNDEFStatus<NFCNDEFTag>(completionHandler: (param0: [CoreNFC.NFCNDEFStatus, Swift.Int, Error])=> void): void;
    /**
     * Asks the reader session for the NDEF support status of the tag.
     */
    queryNDEFStatus<NFCNDEFTag>(): [CoreNFC.NFCNDEFStatus, Swift.Int];
    /**
     * Retrieves an NDEF message from the tag.
     * @paramLabel completionHandler
     */
    readNDEF<NFCNDEFTag>(completionHandler: (param0: [CoreNFC.NFCNDEFMessage, Error])=> void): void;
    /**
     * Retrieves an NDEF message from the tag.
     */
    readNDEF<NFCNDEFTag>(): CoreNFC.NFCNDEFMessage;
    /**
     * Saves an NDEF message to a writable tag.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    writeNDEF<NFCNDEFTag>(param1: CoreNFC.NFCNDEFMessage, completionHandler: (param0: (Error))=> void): void;
    /**
     * Saves an NDEF message to a writable tag.
     * @paramLabel _
     */
    writeNDEF<NFCNDEFTag>(param1: CoreNFC.NFCNDEFMessage): void;
    /**
     * Changes the NDEF tag status to read-only, preventing future write operations.
     * @paramLabel completionHandler
     */
    writeLock<NFCNDEFTag>(completionHandler: (param0: (Error))=> void): void;
    /**
     * Changes the NDEF tag status to read-only, preventing future write operations.
     */
    writeLock<NFCNDEFTag>(): void;
}