export * from "./ParameterKeyPathsBuilder"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class IntentParameterSummary<Intent>{
    /**
     * @paramLabel _
     * @paramLabel table
     * @paramLabel _
     */
    constructor<Intent>(param1: AppIntents.ParameterSummaryString<Intent>, table: Swift.String, param3: (param0: void)=> Swift.PartialKeyPath<Intent>[]);
    /**
     * @paramLabel _
     * @paramLabel table
     */
    constructor<Intent>(param1: AppIntents.ParameterSummaryString<Intent>, table: Swift.String);
    /**
     * @paramLabel _
     */
    constructor<Intent>(param1: (param0: void)=> Swift.PartialKeyPath<Intent>[]);
    constructor<Intent>();
}