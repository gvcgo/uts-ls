import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHCloudIdentifier extends ObjectiveC.NSObject{
    stringValue: Swift.String
    /**
     * @paramLabel stringValue
     */
    constructor(stringValue: Swift.String);
    constructor();
}