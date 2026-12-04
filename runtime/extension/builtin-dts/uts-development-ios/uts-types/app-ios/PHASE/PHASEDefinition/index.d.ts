import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A base class that adds a name to framework definitions. 
 */
export class PHASEDefinition extends ObjectiveC.NSObject{
    /**
     * A unique name for the definition.
     */
    identifier: Swift.String
}