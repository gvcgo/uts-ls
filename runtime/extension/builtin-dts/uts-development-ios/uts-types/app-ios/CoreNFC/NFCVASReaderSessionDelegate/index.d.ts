import * as CoreNFC from 'CoreNFC';

/**
 * A protocol that an object implements to receive callbacks from a VAS reader session.
 */
export interface NFCVASReaderSessionDelegate<NFCVASReaderSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the reader session is active.
     * @paramLabel _
     */
    readerSessionDidBecomeActive<NFCVASReaderSessionDelegate>(param1: CoreNFC.NFCVASReaderSession): void;
    /**
     * Tells the delegate that the session become invalid and provides the reason.
     * @paramLabel _
     * @paramLabel didInvalidateWithError
     */
    readerSession<NFCVASReaderSessionDelegate>(param1: CoreNFC.NFCVASReaderSession, didInvalidateWithError: Error): void;
    /**
     * Tells the delegate that the session become invalid and provides the reason.
     * @paramLabel _
     * @paramLabel didReceive
     */
    readerSession<NFCVASReaderSessionDelegate>(param1: CoreNFC.NFCVASReaderSession, didReceive: CoreNFC.NFCVASResponse[]): void;
}