import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRThreadOperationalDataset extends ObjectiveC.NSObject{
    networkName: Swift.String
    extendedPANID: Foundation.Data
    masterKey: Foundation.Data
    psKc: Foundation.Data
    channel: Swift.UInt16
    panID: Foundation.Data
    /**
     * @paramLabel networkName
     * @paramLabel extendedPANID
     * @paramLabel masterKey
     * @paramLabel psKc
     * @paramLabel channel
     * @paramLabel panID
     */
    constructor(networkName: Swift.String, extendedPANID: Foundation.Data, masterKey: Foundation.Data, psKc: Foundation.Data, channel: Swift.UInt16, panID: Foundation.Data);
    /**
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    data(): Foundation.Data;
}