import * as Swift from 'Swift';

/**
 * A class whose instances contain a property of type 
 and raw
 
storage for an array of 
, whose size is determined at
 
instance creation.
 */
export class ManagedBuffer<Header, Element>{
    /**
     * The stored 
 instance.
     */
    header: Header
    /**
     * Create a new instance of the most-derived class, calling
 
 on the partially-constructed object to generate
 
an initial 
.
     * @paramLabel minimumCapacity
     * @paramLabel makingHeaderWith
     */
    static create<Header, Element>(minimumCapacity: Swift.Int, makingHeaderWith: (param0: (Swift.ManagedBuffer<Header, Element>))=> Header): Swift.ManagedBuffer<Header, Element>;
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
}