import * as ObjectiveC from 'ObjectiveC';
import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NFCISO15693ReadMultipleBlocksConfiguration extends CoreNFC.NFCTagCommandConfiguration{
    range: Foundation._NSRange
    chunkSize: Swift.Int
    /**
     * @paramLabel range
     * @paramLabel chunkSize
     */
    constructor(range: Foundation._NSRange, chunkSize: Swift.Int);
    /**
     * @paramLabel range
     * @paramLabel chunkSize
     * @paramLabel maximumRetries
     * @paramLabel retryInterval
     */
    constructor(range: Foundation._NSRange, chunkSize: Swift.Int, maximumRetries: Swift.Int, retryInterval: Swift.Double);
    constructor();
}