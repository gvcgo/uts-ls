import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INBillPayee extends ObjectiveC.NSObject{
    /**
     * @paramLabel nickname
     * @paramLabel number
     * @paramLabel organizationName
     */
    constructor(nickname: Intents.INSpeakableString, _number: Swift.String, organizationName: Intents.INSpeakableString);
    nickname: Intents.INSpeakableString
    accountNumber: Swift.String
    organizationName: Intents.INSpeakableString
}