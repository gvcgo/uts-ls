import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSearchForAccountsIntent extends Intents.INIntent{
    /**
     * @paramLabel accountNickname
     * @paramLabel accountType
     * @paramLabel organizationName
     * @paramLabel requestedBalanceType
     */
    constructor(accountNickname: Intents.INSpeakableString, accountType: Intents.INAccountType, organizationName: Intents.INSpeakableString, requestedBalanceType: Intents.INBalanceType);
    accountNickname: Intents.INSpeakableString
    accountType: Intents.INAccountType
    organizationName: Intents.INSpeakableString
    requestedBalanceType: Intents.INBalanceType
    constructor();
}