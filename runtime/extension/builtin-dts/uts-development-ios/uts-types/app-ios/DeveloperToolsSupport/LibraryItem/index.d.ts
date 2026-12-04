export * from "./Category"

import * as Swift from 'Swift';
import * as DeveloperToolsSupport from 'DeveloperToolsSupport';

/**
 * A single item to add to the Xcode library.
 */
export class LibraryItem{
    /**
     * Creates a new library item.
     * @paramLabel _
     * @paramLabel visible
     * @paramLabel title
     * @paramLabel category
     * @paramLabel matchingSignature
     */
    constructor<SnippetExpressionType>(param1: (param0: void)=> SnippetExpressionType, visible: Swift.Bool, title: Swift.String, category: DeveloperToolsSupport.LibraryItem.Category, matchingSignature: Swift.String);
}