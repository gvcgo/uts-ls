import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * The abstract superclass for media items, media item collections, and media playlist instances.
 */
export class MPMediaEntity extends ObjectiveC.NSObject{
    /**
     * Indicates if a media property key can be used to construct a media property predicate.
     * @paramLabel byProperty
     */
    static canFilter(byProperty: Swift.String): Swift.Bool;
    /**
     * Executes a provided block with the fetched values for the given item properties.
     * @paramLabel forProperties
     * @paramLabel using
     */
    enumerateValues(forProperties: Swift.Set<Swift.String>, using: (param0: [Swift.String, any, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Retrieves the value for a specified media property key.
     * @paramLabel forProperty
     */
    value(forProperty: Swift.String): any;
    /**
     * The persistent identifier for a media entity.
     */
    persistentID: Swift.UInt64
    constructor();
}