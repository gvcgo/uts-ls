import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartCallIntent extends Intents.INIntent{
    /**
     * @paramLabel callRecordFilter
     * @paramLabel callRecordToCallBack
     * @paramLabel audioRoute
     * @paramLabel destinationType
     * @paramLabel contacts
     * @paramLabel callCapability
     */
    constructor(callRecordFilter: Intents.INCallRecordFilter, callRecordToCallBack: Intents.INCallRecord, audioRoute: Intents.INCallAudioRoute, destinationType: Intents.INCallDestinationType, contacts: Intents.INPerson[], callCapability: Intents.INCallCapability);
    callRecordFilter: Intents.INCallRecordFilter
    callRecordToCallBack: Intents.INCallRecord
    audioRoute: Intents.INCallAudioRoute
    destinationType: Intents.INCallDestinationType
    contacts: Intents.INPerson[]
    callCapability: Intents.INCallCapability
    constructor();
    /**
     * @paramLabel audioRoute
     * @paramLabel destinationType
     * @paramLabel contacts
     * @paramLabel recordTypeForRedialing
     * @paramLabel callCapability
     */
    constructor(audioRoute: Intents.INCallAudioRoute, destinationType: Intents.INCallDestinationType, contacts: Intents.INPerson[], recordTypeForRedialing: Intents.INCallRecordType, callCapability: Intents.INCallCapability);
    recordTypeForRedialing: Intents.INCallRecordType
}