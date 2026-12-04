import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An abstract class whose subclasses enumerate collections of objects, such as arrays and dictionaries.
 */
export class NSEnumerator extends ObjectiveC.NSObject{
    /**
     * Returns the next object from the collection being enumerated.
     */
    nextObject(): any;
    constructor();
    /**
     * The array of unenumerated objects.
     */
    allObjects: any[]
    /**
     * Return an 
 over the 
.
     */
    makeIterator(): Foundation.NSFastEnumerationIterator;
}