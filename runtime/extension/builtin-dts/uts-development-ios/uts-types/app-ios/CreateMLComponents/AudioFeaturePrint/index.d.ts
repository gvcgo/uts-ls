export * from "./FeatureSequence"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class AudioFeaturePrint{
    windowDuration: Swift.Double
    overlapFactor: Swift.Double
    /**
     * @paramLabel windowDuration
     * @paramLabel overlapFactor
     */
    constructor(windowDuration: Swift.Double, overlapFactor: Swift.Double);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<S>(to: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.AudioFeaturePrint.FeatureSequence;
    debugDescription: Swift.String
}