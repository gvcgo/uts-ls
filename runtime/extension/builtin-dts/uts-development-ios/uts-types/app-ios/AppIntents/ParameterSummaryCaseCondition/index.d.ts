import * as AppIntents from 'AppIntents';

export class ParameterSummaryCaseCondition<Intent, Value, Summary>{
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Intent, Value, Summary>(param1: Value, param2: (param0: void)=> Summary);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Intent, Value, Summary>(param1: Value[], param2: (param0: void)=> Summary);
}