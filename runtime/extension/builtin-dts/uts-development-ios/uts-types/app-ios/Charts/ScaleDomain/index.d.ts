import * as Swift from 'Swift';
import * as Charts from 'Charts';

export interface ScaleDomain{
    /**
     * @paramLabel includesZero
     * @paramLabel reversed
     */
    /**
     * @paramLabel includesZero
     * @paramLabel reversed
     * @paramLabel dataType
     * @paramLabel modifyInferredDomain
     */
}

export namespace ScaleDomain{
    export var automatic: Charts.AutomaticScaleDomain
    export function automatic<ScaleDomain = Charts.AutomaticScaleDomain>(includesZero: Swift.Bool, reversed: Swift.Bool): Charts.AutomaticScaleDomain;
    export function automatic<ScaleDomain = Charts.AutomaticScaleDomain, DataValue>(includesZero: Swift.Bool, reversed: Swift.Bool, dataType: DataValue, modifyInferredDomain: (param0: (DataValue[]))=> void): Charts.AutomaticScaleDomain;
}