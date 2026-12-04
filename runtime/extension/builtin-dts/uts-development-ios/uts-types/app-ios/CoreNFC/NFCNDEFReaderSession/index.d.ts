import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as CoreNFC from 'CoreNFC';

/**
 * A reader session for detecting NFC Data Exchange Format (NDEF) tags.
 */
export class NFCNDEFReaderSession extends CoreNFC.NFCReaderSession{
    /**
     * Creates and initializes a new NFC NDEF reader session.
     * @paramLabel delegate
     * @paramLabel queue
     * @paramLabel invalidateAfterFirstRead
     */
    constructor(delegate: CoreNFC.NFCNDEFReaderSessionDelegate, queue: Dispatch.DispatchQueue, invalidateAfterFirstRead: Swift.Bool);
    /**
     * Restarts the polling sequence so the reader session can discover new tags.
     */
    restartPolling(): void;
    /**
     * Connects the reader session to a tag and activates that tag.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    connect(to: CoreNFC.NFCNDEFTag, completionHandler: (param0: (Error))=> void): void;
    /**
     * Connects the reader session to a tag and activates that tag.
     * @paramLabel to
     */
    connect(to: CoreNFC.NFCNDEFTag): void;
}