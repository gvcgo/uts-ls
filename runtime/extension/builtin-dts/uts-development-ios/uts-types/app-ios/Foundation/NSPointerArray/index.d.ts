import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A collection similar to an array, but with a broader range of available memory semantics.
 */
export class NSPointerArray extends ObjectiveC.NSObject{
    /**
     * Initializes the receiver to use the given functions.
     * @paramLabel options
     */
    constructor(options: Foundation.NSPointerFunctions.Options);
    /**
     * Initializes the receiver to use the given functions.
     * @paramLabel pointerFunctions
     */
    constructor(pointerFunctions: Foundation.NSPointerFunctions);
    /**
     * The functions in use by the receiver.
     */
    pointerFunctions: Foundation.NSPointerFunctions
    /**
     * Returns the pointer at a given index.
     * @paramLabel at
     */
    pointer(at: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * Adds a given pointer to the receiver.
     * @paramLabel _
     */
    addPointer(param1: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes the pointer at a given index.
     * @paramLabel at
     */
    removePointer(at: Swift.Int): void;
    /**
     * Inserts a pointer at a given index.
     * @paramLabel _
     * @paramLabel at
     */
    insertPointer(param1: Swift.UnsafeMutableRawPointer, at: Swift.Int): void;
    /**
     * Replaces the pointer at a given index.
     * @paramLabel at
     * @paramLabel withPointer
     */
    replacePointer(at: Swift.Int, withPointer: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes 
 values from the receiver.
     */
    compact(): void;
    /**
     * The number of elements in the receiver.
     */
    count: Swift.Int
    /**
     * Initializes the receiver to use the given functions.
     */
    constructor();
    /**
     * Returns a new pointer array that maintains strong references to its elements.
     */
    static strongObjects(): Foundation.NSPointerArray;
    /**
     * Returns a new pointer array that maintains weak references to its elements.
     */
    static weakObjects(): Foundation.NSPointerArray;
    /**
     * All the objects in the receiver.
     */
    allObjects: any[]
}