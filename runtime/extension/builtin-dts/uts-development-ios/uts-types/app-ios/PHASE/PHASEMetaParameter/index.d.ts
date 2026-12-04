import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A named parameter with a value that the app can change over time.
 */
export class PHASEMetaParameter extends ObjectiveC.NSObject{
    /**
     * A unique name for the metaparameter.
     */
    identifier: Swift.String
    /**
     * A value for the metaparameter.
     */
    value: any
}