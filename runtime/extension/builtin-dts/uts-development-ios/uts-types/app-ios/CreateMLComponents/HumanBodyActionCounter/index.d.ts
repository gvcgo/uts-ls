export * from "./CumulativeSumSequence"

import * as CreateMLComponents from 'CreateMLComponents';

export class HumanBodyActionCounter{
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.HumanBodyActionCounter.CumulativeSumSequence;
}