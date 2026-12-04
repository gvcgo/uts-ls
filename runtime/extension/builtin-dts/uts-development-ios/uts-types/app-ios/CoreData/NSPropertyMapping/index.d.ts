import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A mapping instance that specifies in a model how to map from a property in a source entity to a property in a destination entity.
 */
export class NSPropertyMapping extends ObjectiveC.NSObject{
    /**
     * The name of the property in the destination entity for the property mapping.
     */
    name: Swift.String
    /**
     * The value expression for the property mapping.
     */
    valueExpression: Foundation.NSExpression
    /**
     * The user info for the property mapping.
     */
    userInfo: 
    constructor();
}