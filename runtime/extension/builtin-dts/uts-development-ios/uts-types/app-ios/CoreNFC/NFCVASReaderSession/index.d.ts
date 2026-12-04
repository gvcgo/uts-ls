import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CoreNFC from 'CoreNFC';

/**
 * A reader session for processing Value Added Service (VAS) tags.
 */
export class NFCVASReaderSession extends CoreNFC.NFCReaderSession{
    /**
     * Creates a VAS reader session.
     * @paramLabel vasCommandConfigurations
     * @paramLabel delegate
     * @paramLabel queue
     */
    constructor(vasCommandConfigurations: CoreNFC.NFCVASCommandConfiguration[], delegate: CoreNFC.NFCVASReaderSessionDelegate, queue: Dispatch.DispatchQueue);
}