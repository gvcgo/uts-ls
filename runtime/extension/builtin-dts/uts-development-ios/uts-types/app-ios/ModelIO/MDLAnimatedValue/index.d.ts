import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedValue extends ObjectiveC.NSObject{
    isAnimated(): Swift.Bool;
    precision: ModelIO.MDLDataPrecision
    timeSampleCount: Swift.Int
    minimumTime: Swift.Double
    maximumTime: Swift.Double
    interpolation: ModelIO.MDLAnimatedValueInterpolation
    keyTimes: Foundation.NSNumber[]
    clear(): void;
    constructor();
    times: Swift.Double[]
}