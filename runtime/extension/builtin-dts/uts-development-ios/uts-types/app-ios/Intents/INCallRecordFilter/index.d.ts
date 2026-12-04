import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallRecordFilter extends ObjectiveC.NSObject{
    /**
     * @paramLabel participants
     * @paramLabel callTypes
     * @paramLabel callCapability
     */
    constructor(participants: Intents.INPerson[], callTypes: Intents.INCallRecordTypeOptions, callCapability: Intents.INCallCapability);
    participants: Intents.INPerson[]
    callTypes: Intents.INCallRecordTypeOptions
    callCapability: Intents.INCallCapability
}