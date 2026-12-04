import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';

/**
 * An object that provides a flexible method of defining animated transformations.
 */
export class CAValueFunction extends ObjectiveC.NSObject{
    /**
     * Returns the value function object identified by the name.
     * @paramLabel name
     */
    constructor(name: QuartzCore.CAValueFunctionName);
    /**
     * Returns the name of the value function.
     */
    name: QuartzCore.CAValueFunctionName
    /**
     * Returns the value function object identified by the name.
     */
    constructor();
}