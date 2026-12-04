import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';

/**
 * A general interface for interacting with a reader session.
 */
export interface NFCReaderSessionProtocol<NFCReaderSessionProtocol> extends NSObjectProtocol{
    /**
     * A Boolean value that indicates whether the reader session is started and ready to use.
     */
    isReady: Swift.Bool
    /**
     * A custom description that helps users understand how they can use NFC reader mode in your app.
     */
    alertMessage: Swift.String
    /**
     * Starts the reader session.
     */
    begin<NFCReaderSessionProtocol>(): void;
    /**
     * Closes the reader session and displays an error message to the user.
     */
    invalidate<NFCReaderSessionProtocol>(): void;
    /**
     * Closes the reader session and displays an error message to the user.
     * @paramLabel errorMessage
     */
    invalidate<NFCReaderSessionProtocol>(errorMessage: Swift.String): void;
}