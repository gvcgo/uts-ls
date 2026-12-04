import * as CoreNFC from 'CoreNFC';

/**
 * A protocol that an object implements to serve as an NDEF reader session delegate.
 */
export interface NFCNDEFReaderSessionDelegate<NFCNDEFReaderSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the reason for invalidating a reader session.
     * @paramLabel _
     * @paramLabel didInvalidateWithError
     */
    readerSession<NFCNDEFReaderSessionDelegate>(param1: CoreNFC.NFCNDEFReaderSession, didInvalidateWithError: Error): void;
    /**
     * Tells the delegate the reason for invalidating a reader session.
     * @paramLabel _
     * @paramLabel didDetectNDEFs
     */
    readerSession<NFCNDEFReaderSessionDelegate>(param1: CoreNFC.NFCNDEFReaderSession, didDetectNDEFs: CoreNFC.NFCNDEFMessage[]): void;
    /**
     * Tells the delegate the reason for invalidating a reader session.
     * @paramLabel _
     * @paramLabel didDetect
     */
    readerSession<NFCNDEFReaderSessionDelegate>(param1: CoreNFC.NFCNDEFReaderSession, didDetect: CoreNFC.NFCNDEFTag[]): void;
    /**
     * Tells the delegate that the reader session is active.
     * @paramLabel _
     */
    readerSessionDidBecomeActive<NFCNDEFReaderSessionDelegate>(param1: CoreNFC.NFCNDEFReaderSession): void;
}