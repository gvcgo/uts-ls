export * from "./Prediction"

import * as CreateMLComponents from 'CreateMLComponents';

export class HumanBodyActionPeriodPredictor{
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CreateMLComponents.Pose[], eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.HumanBodyActionPeriodPredictor.Prediction[];
}