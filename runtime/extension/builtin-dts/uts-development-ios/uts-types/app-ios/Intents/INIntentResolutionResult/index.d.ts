import * as ObjectiveC from 'ObjectiveC';

export class INIntentResolutionResult extends ObjectiveC.NSObject{
    static needsValue(): INIntentResolutionResult;
    static notRequired(): INIntentResolutionResult;
    static unsupported(): INIntentResolutionResult;
}