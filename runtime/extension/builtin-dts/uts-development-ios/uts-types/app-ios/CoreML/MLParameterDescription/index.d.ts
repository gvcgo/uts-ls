import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

/**
 * A description of a model parameter that includes a default value and a constraint, if applicable.
 */
export class MLParameterDescription extends ObjectiveC.NSObject{
    /**
     * The key for this parameter description value.
     */
    key: CoreML.MLParameterKey
    /**
     * The default value for the parameter.
     */
    defaultValue: any
    /**
     * The constraints of this paramter description value, if and only if the value is numerical.
     */
    numericConstraint: CoreML.MLNumericConstraint
    constructor();
}