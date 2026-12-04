import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object representing a static, unordered collection of unique objects.
 */
export class NSSet extends ObjectiveC.NSObject{
    /**
     * The number of members in the set.
     */
    count: Swift.Int
    /**
     * Determines whether a given object is present in the set, and returns that object if it is.
     * @paramLabel _
     */
    member(param1: any): any;
    /**
     * Returns an enumerator object that lets you access each object in the set.
     */
    objectEnumerator(): Foundation.NSEnumerator;
    /**
     * Initializes a newly allocated set.
     */
    constructor();
    /**
     * Initializes a newly allocated set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated set.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * An array containing the set’s members, or an empty array if the set has no members.
     */
    allObjects: any[]
    /**
     * Returns one of the objects in the set, or 
 if the set contains no objects.
     */
    anyObject(): any;
    /**
     * Returns a Boolean value that indicates whether a given object is present in the set.
     * @paramLabel _
     */
    contains(param1: any): Swift.Bool;
    /**
     * A string that represents the contents of the set, formatted as a property list.
     */
    description: Swift.String
    /**
     * Returns a string that represents the contents of the set, formatted as a property list.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * Returns a Boolean value that indicates whether at least one object in the receiving set is also present in another given set.
     * @paramLabel _
     */
    intersects(param1: Swift.Set<Swift.AnyHashable>): Swift.Bool;
    /**
     * Compares the receiving set to another set.
     * @paramLabel to
     */
    isEqual(to: Swift.Set<Swift.AnyHashable>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether every object in the receiving set is also present in another given set.
     * @paramLabel of
     */
    isSubset(of: Swift.Set<Swift.AnyHashable>): Swift.Bool;
    /**
     * Returns a new set formed by adding a given object to the receiving set.
     * @paramLabel _
     */
    adding(param1: any): Swift.Set<Swift.AnyHashable>;
    /**
     * Returns a new set formed by adding the objects in a given array to the receiving set.
     * @paramLabel from
     */
    addingObjects(from: Swift.Set<Swift.AnyHashable>): Swift.Set<Swift.AnyHashable>;
    /**
     * Returns a new set formed by adding the objects in a given array to the receiving set.
     * @paramLabel from
     */
    addingObjects(from: any[]): Swift.Set<Swift.AnyHashable>;
    /**
     * Executes a given block using each object in the set, using the specified enumeration options.
     * @paramLabel _
     */
    enumerateObjects(param1: (param0: [any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each object in the set, using the specified enumeration options.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects(options: Foundation.NSEnumerationOptions, using: (param0: [any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a set of objects that pass a test in a given block, using the specified enumeration options.
     * @paramLabel passingTest
     */
    objects(passingTest: (param0: [any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Set<Swift.AnyHashable>;
    /**
     * Returns a set of objects that pass a test in a given block, using the specified enumeration options.
     * @paramLabel options
     * @paramLabel passingTest
     */
    objects(options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Set<Swift.AnyHashable>;
    /**
     * Initializes a newly allocated set.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Initializes a newly allocated set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated set.
     * @paramLabel set
     */
    constructor(set: Swift.Set<Swift.AnyHashable>);
    /**
     * Initializes a newly allocated set.
     * @paramLabel set
     * @paramLabel copyItems
     */
    constructor(set: Swift.Set<Swift.AnyHashable>, copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated set.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Return a set containing the results of invoking 
 on each of the receiving set's members.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Invokes 
 on each of the set’s members.
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel options
     * @paramLabel context
     */
    addObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, options: Foundation.NSKeyValueObservingOptions, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel context
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String): void;
    /**
     * Returns an array of the set’s content sorted as specified by a given array of sort descriptors.
     * @paramLabel using
     */
    sortedArray(using: Foundation.NSSortDescriptor[]): any[];
    /**
     * Evaluates a given predicate against each object in the receiving set and returns a new set containing the objects for which the predicate returns true.
     * @paramLabel using
     */
    filtered(using: Foundation.NSPredicate): Swift.Set<Swift.AnyHashable>;
    /**
     * Return an 
 over the elements of this 
.
     */
    makeIterator(): Foundation.NSFastEnumerationIterator;
    underestimatedCount: Swift.Int
    /**
     * Initializes a newly allocated set.
     * @paramLabel objects
     */
    constructor(objects: any[]);
    /**
     * Initializes a newly allocated set.
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: any[]);
    /**
     * Initializes a newly allocated set.
     * @paramLabel set
     */
    constructor(set: Foundation.NSSet);
    customMirror: Swift.Mirror
}