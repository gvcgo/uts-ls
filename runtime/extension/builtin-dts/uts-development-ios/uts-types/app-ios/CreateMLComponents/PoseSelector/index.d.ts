import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export class PoseSelector{
    strategy: CreateMLComponents.PoseSelectionStrategy
    confidenceThreshold: Swift.Float
    /**
     * @paramLabel strategy
     * @paramLabel confidenceThreshold
     */
    constructor(strategy: CreateMLComponents.PoseSelectionStrategy, confidenceThreshold: Swift.Float);
    /**
     * @paramLabel strategy
     */
    constructor(strategy: CreateMLComponents.PoseSelectionStrategy);
    constructor();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CreateMLComponents.Pose[], eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.Pose;
    debugDescription: Swift.String
}