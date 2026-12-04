import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartCallCallRecordToCallBackResolutionResult extends Intents.INCallRecordResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INStartCallCallRecordToCallBackUnsupportedReason): INStartCallCallRecordToCallBackResolutionResult;
    /**
     * @paramLabel callRecordResolutionResult
     */
    constructor(callRecordResolutionResult: Intents.INCallRecordResolutionResult);
}