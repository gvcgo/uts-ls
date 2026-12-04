import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view controller that displays a standard interface for looking up the definition of a word or term.
 */
export class UIReferenceLibraryViewController extends UIKit.UIViewController{
    /**
     * Returns whether a definition is available for the given term.
     * @paramLabel forTerm
     */
    static dictionaryHasDefinition(forTerm: Swift.String): Swift.Bool;
    /**
     * Creates a reference-library view controller from data in an unarchiver.
     * @paramLabel term
     */
    constructor(term: Swift.String);
    /**
     * Creates a reference-library view controller from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}