import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class ParameterSummarySwitchCondition<Intent, Value, CaseCondition>{
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Intent, Value, CaseCondition>(param1: Swift.KeyPath<Intent, AppIntents.IntentParameter>, param2: (param0: void)=> CaseCondition);
}