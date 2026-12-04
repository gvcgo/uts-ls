import * as Swift from 'Swift';

/**
 * Contains a buffer object, and provides access to an instance of
 
 and contiguous storage for an arbitrary number of
 
 instances stored in that buffer.
 */
export class ManagedBufferPointer<Header, Element>{
    /**
     * Manage the given 
.
     * @paramLabel bufferClass
     * @paramLabel minimumCapacity
     * @paramLabel makingHeaderWith
     */
    constructor<Header, Element>(bufferClass: Swift.AnyObject.Type, minimumCapacity: Swift.Int, makingHeaderWith: (param0: [Swift.AnyObject, (param0: (Swift.AnyObject))=> Swift.Int])=> Header);
    /**
     * Manage the given 
.
     * @paramLabel unsafeBufferObject
     */
    constructor<Header, Element>(unsafeBufferObject: Swift.AnyObject);
    /**
     * The stored 
 instance.
     */
    header: Header
    /**
     * Returns the object instance being used for storage.
     */
    buffer: Swift.AnyObject
    /**
     * The actual number of elements that can be stored in this object.
     */
    capacity: Swift.Int
    /**
     * @paramLabel _
     */
    withUnsafeMutablePointerToHeader<Header, Element, R>(param1: (param0: (Swift.UnsafeMutablePointer<Header>))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutablePointerToElements<Header, Element, R>(param1: (param0: (Swift.UnsafeMutablePointer<Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutablePointers<Header, Element, R>(param1: (param0: [Swift.UnsafeMutablePointer<Header>, Swift.UnsafeMutablePointer<Element>])=> R): R;
    /**
     * Returns 
 if 
 holds the only strong reference to its
 
buffer; otherwise, returns 
.
     */
    isUniqueReference<Header, Element>(): Swift.Bool;
}