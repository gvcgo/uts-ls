import * as SwiftUI from 'SwiftUI';

/**
 * A type-erased view.
 */
export class AnyView{
    /**
     * Create an instance that type-erases 
.
     * @paramLabel _
     */
    constructor<V>(param1: V);
    /**
     * Create an instance that type-erases 
.
     * @paramLabel erasing
     */
    constructor<V>(erasing: V);
}