import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPaymentAccount extends ObjectiveC.NSObject{
    /**
     * @paramLabel nickname
     * @paramLabel number
     * @paramLabel accountType
     * @paramLabel organizationName
     * @paramLabel balance
     * @paramLabel secondaryBalance
     */
    constructor(nickname: Intents.INSpeakableString, _number: Swift.String, accountType: Intents.INAccountType, organizationName: Intents.INSpeakableString, balance: Intents.INBalanceAmount, secondaryBalance: Intents.INBalanceAmount);
    /**
     * @paramLabel nickname
     * @paramLabel number
     * @paramLabel accountType
     * @paramLabel organizationName
     */
    constructor(nickname: Intents.INSpeakableString, _number: Swift.String, accountType: Intents.INAccountType, organizationName: Intents.INSpeakableString);
    nickname: Intents.INSpeakableString
    accountNumber: Swift.String
    accountType: Intents.INAccountType
    organizationName: Intents.INSpeakableString
    balance: Intents.INBalanceAmount
    secondaryBalance: Intents.INBalanceAmount
}