import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A view type that compares itself against its previous value and prevents its
 
child updating if its new value is the same as its old value.
 */
export class EquatableView<Content>{
    content: Content
    /**
     * @paramLabel content
     */
    constructor<Content>(content: Content);
}