import * as Swift from 'Swift';

/**
 * A protocol for providing default, mininum, and maximum values of a parameter.
 */
export interface CHHapticParameterAttributes<CHHapticParameterAttributes> extends NSObjectProtocol{
    /**
     * The minimum value the parameter can take.
     */
    minValue: Swift.Float
    /**
     * The maximum value the parameter can take.
     */
    maxValue: Swift.Float
    /**
     * The default value of the parameter value.
     */
    defaultValue: Swift.Float
}