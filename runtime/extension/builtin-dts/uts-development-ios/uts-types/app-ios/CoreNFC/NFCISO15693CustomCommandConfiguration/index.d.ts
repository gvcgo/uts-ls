import * as ObjectiveC from 'ObjectiveC';
import * as CoreNFC from 'CoreNFC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class NFCISO15693CustomCommandConfiguration extends CoreNFC.NFCTagCommandConfiguration{
    manufacturerCode: Swift.Int
    customCommandCode: Swift.Int
    requestParameters: Foundation.Data
    /**
     * @paramLabel manufacturerCode
     * @paramLabel customCommandCode
     * @paramLabel requestParameters
     */
    constructor(manufacturerCode: Swift.Int, customCommandCode: Swift.Int, requestParameters: Foundation.Data);
    /**
     * @paramLabel manufacturerCode
     * @paramLabel customCommandCode
     * @paramLabel requestParameters
     * @paramLabel maximumRetries
     * @paramLabel retryInterval
     */
    constructor(manufacturerCode: Swift.Int, customCommandCode: Swift.Int, requestParameters: Foundation.Data, maximumRetries: Swift.Int, retryInterval: Swift.Double);
    constructor();
}