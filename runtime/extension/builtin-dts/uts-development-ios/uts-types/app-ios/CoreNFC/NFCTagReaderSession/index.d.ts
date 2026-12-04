export * from "./PollingOption"

import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CoreNFC from 'CoreNFC';

/**
 * A reader session for detecting ISO7816, ISO15693, FeliCa, and MIFARE tags.
 */
export class NFCTagReaderSession extends CoreNFC.NFCReaderSession{
    /**
     * Restarts the polling sequence so the reader session can discover new tags.
     */
    restartPolling(): void;
    /**
     * The tag connected to the reader session.
     */
    connectedTag: CoreNFC.NFCTag
    /**
     * Creates an NFC tag reader session.
     * @paramLabel pollingOption
     * @paramLabel delegate
     * @paramLabel queue
     */
    constructor(pollingOption: CoreNFC.NFCTagReaderSession.PollingOption, delegate: CoreNFC.NFCTagReaderSessionDelegate, queue: Dispatch.DispatchQueue);
    /**
     * Connects the reader session to a tag and activates that tag.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    connect(to: CoreNFC.NFCTag, completionHandler: (param0: (Error))=> void): void;
    /**
     * Connects the reader session to a tag and activates that tag.
     * @paramLabel to
     */
    connect(to: CoreNFC.NFCTag): void;
}