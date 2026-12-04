import * as CoreNFC from 'CoreNFC';

/**
 * A protocol that an object implements to receive callbacks sent from an NFC tag reader session.
 */
export interface NFCTagReaderSessionDelegate<NFCTagReaderSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the reader session is active.
     * @paramLabel _
     */
    tagReaderSessionDidBecomeActive<NFCTagReaderSessionDelegate>(param1: CoreNFC.NFCTagReaderSession): void;
    /**
     * Tells the delegate the reason for invalidating a reader session.
     * @paramLabel _
     * @paramLabel didInvalidateWithError
     */
    tagReaderSession<NFCTagReaderSessionDelegate>(param1: CoreNFC.NFCTagReaderSession, didInvalidateWithError: Error): void;
    /**
     * Tells the delegate the reason for invalidating a reader session.
     * @paramLabel _
     * @paramLabel didDetect
     */
    tagReaderSession<NFCTagReaderSessionDelegate>(param1: CoreNFC.NFCTagReaderSession, didDetect: CoreNFC.NFCTag[]): void;
}