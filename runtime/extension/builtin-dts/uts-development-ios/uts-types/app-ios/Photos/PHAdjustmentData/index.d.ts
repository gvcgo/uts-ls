import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAdjustmentData extends ObjectiveC.NSObject{
    /**
     * @paramLabel formatIdentifier
     * @paramLabel formatVersion
     * @paramLabel data
     */
    constructor(formatIdentifier: Swift.String, formatVersion: Swift.String, data: Foundation.Data);
    formatIdentifier: Swift.String
    formatVersion: Swift.String
    data: Foundation.Data
    constructor();
}