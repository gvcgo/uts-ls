import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A network packet and its associated properties.
 */
export class NEPacket extends ObjectiveC.NSObject{
    /**
     * @paramLabel data
     * @paramLabel protocolFamily
     */
    constructor(data: Foundation.Data, protocolFamily: Swift.UInt8);
    data: Foundation.Data
    protocolFamily: Swift.UInt8
    metadata: NetworkExtension.NEFlowMetaData
    constructor();
}