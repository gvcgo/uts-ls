import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSPointerFunctions{
    /**
     * Defines the memory and personality options for an 
 object.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Use strong write-barriers to backing store; use garbage-collected memory on copy-in.
         */
        static strongMemory: Foundation.NSPointerFunctions.Options
        /**
         * Take no action when pointers are deleted.
         */
        static opaqueMemory: Foundation.NSPointerFunctions.Options
        /**
         * Use 
 on removal, 
 on copy in.
         */
        static mallocMemory: Foundation.NSPointerFunctions.Options
        /**
         * Use Mach memory.
         */
        static machVirtualMemory: Foundation.NSPointerFunctions.Options
        /**
         * Uses weak read and write barriers appropriate for ARC or GC. Using NSPointerFunctionsWeakMemory object references will turn to 
 on last release.
         */
        static weakMemory: Foundation.NSPointerFunctions.Options
        /**
         * Use 
 and 
 methods for hashing and equality comparisons, use the 
 method for a description.
         */
        static objectPersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use shifted pointer for the hash value and direct comparison to determine equality.
         */
        static opaquePersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use shifted pointer for the hash value and direct comparison to determine equality; use the 
 method for a description.
         */
        static objectPointerPersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use a string hash and 
; C-string '
' style description.
         */
        static cStringPersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use a memory hash and 
 (using a size function that you must set—see 
).
         */
        static structPersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use unshifted value as hash and equality.
         */
        static integerPersonality: Foundation.NSPointerFunctions.Options
        /**
         * Use the memory acquire function to allocate and copy items on input (see 
).
         */
        static copyIn: Foundation.NSPointerFunctions.Options
    }
}