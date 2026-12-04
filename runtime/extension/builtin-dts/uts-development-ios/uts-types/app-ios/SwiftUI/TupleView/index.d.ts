import * as SwiftUI from 'SwiftUI';

/**
 * A View created from a swift tuple of View values.
 */
export class TupleView<T>{
    value: T
    /**
     * @paramLabel _
     */
    constructor<T>(param1: T);
}