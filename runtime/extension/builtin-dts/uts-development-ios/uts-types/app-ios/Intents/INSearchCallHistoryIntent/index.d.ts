import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSearchCallHistoryIntent extends Intents.INIntent{
    dateCreated: Intents.INDateComponentsRange
    recipient: Intents.INPerson
    callCapabilities: Intents.INCallCapabilityOptions
    callTypes: Intents.INCallRecordTypeOptions
    constructor();
    /**
     * @paramLabel call
     * @paramLabel dateCreated
     * @paramLabel recipient
     * @paramLabel callCapabilities
     */
    constructor(call: Intents.INCallRecordType, dateCreated: Intents.INDateComponentsRange, recipient: Intents.INPerson, callCapabilities: Intents.INCallCapabilityOptions);
    callType: Intents.INCallRecordType
    /**
     * @paramLabel dateCreated
     * @paramLabel recipient
     * @paramLabel callCapabilities
     * @paramLabel callTypes
     * @paramLabel unseen
     */
    constructor(dateCreated: Intents.INDateComponentsRange, recipient: Intents.INPerson, callCapabilities: Intents.INCallCapabilityOptions, callTypes: Intents.INCallRecordTypeOptions, unseen: Swift.Bool);
    unseen: Swift.Bool
}