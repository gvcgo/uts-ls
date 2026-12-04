export * from "./OptionsKey"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that contains Interface Builder nib files.
 */
export class UINib extends ObjectiveC.NSObject{
    /**
     * Creates a nib object from nib data stored in memory.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a nib object from nib data stored in memory.
     * @paramLabel data
     * @paramLabel bundle
     */
    constructor(data: Foundation.Data, bundle: Foundation.Bundle);
    /**
     * Unarchives and instantiates the in-memory contents of the nib object’s nib file, creating a distinct object tree and set of top-level objects.
     * @paramLabel withOwner
     * @paramLabel options
     */
    instantiate(withOwner: any, options: ): any[];
    /**
     * Creates a nib object from nib data stored in memory.
     */
    constructor();
}