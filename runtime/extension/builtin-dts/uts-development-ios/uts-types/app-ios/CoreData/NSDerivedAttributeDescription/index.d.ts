import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Foundation from 'Foundation';

/**
 * A description of an attribute of a Core Data entity that derives its value from one or more other properties.
 */
export class NSDerivedAttributeDescription extends CoreData.NSAttributeDescription{
    /**
     * An expression for generating derived data.
     */
    derivationExpression: Foundation.NSExpression
    constructor();
}