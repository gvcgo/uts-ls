import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class INCallRecord extends ObjectiveC.NSObject{
    identifier: Swift.String
    dateCreated: Foundation.Date
    callRecordType: Intents.INCallRecordType
    callCapability: Intents.INCallCapability
    participants: Intents.INPerson[]
    caller: Intents.INPerson
    /**
     * @paramLabel identifier
     * @paramLabel dateCreated
     * @paramLabel caller
     * @paramLabel callRecordType
     * @paramLabel callCapability
     * @paramLabel callDuration
     * @paramLabel unseen
     * @paramLabel numberOfCalls
     */
    constructor(identifier: Swift.String, dateCreated: Foundation.Date, caller: Intents.INPerson, callRecordType: Intents.INCallRecordType, callCapability: Intents.INCallCapability, callDuration: Swift.Double, unseen: Swift.Bool, numberOfCalls: Swift.Int);
    /**
     * @paramLabel identifier
     * @paramLabel dateCreated
     * @paramLabel caller
     * @paramLabel callRecordType
     * @paramLabel callCapability
     * @paramLabel callDuration
     * @paramLabel unseen
     */
    constructor(identifier: Swift.String, dateCreated: Foundation.Date, caller: Intents.INPerson, callRecordType: Intents.INCallRecordType, callCapability: Intents.INCallCapability, callDuration: Swift.Double, unseen: Swift.Bool);
    callDuration: Swift.Double
    unseen: Swift.Bool
    numberOfCalls: Swift.Int
}