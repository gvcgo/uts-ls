import * as ObjectiveC from 'ObjectiveC';
import * as AVRouting from 'AVRouting';
import * as Foundation from 'Foundation';

export class AVCustomRoutingPartialIP extends ObjectiveC.NSObject{
    address: Foundation.Data
    mask: Foundation.Data
    /**
     * @paramLabel address
     * @paramLabel mask
     */
    constructor(address: Foundation.Data, mask: Foundation.Data);
}