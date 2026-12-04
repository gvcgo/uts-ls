import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as LinkPresentation from 'LinkPresentation';

/**
 * A rich visual representation of a link.
 */
export class LPLinkView extends UIKit.UIView{
    /**
     * Initializes a placeholder link view without metadata for a given URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes a placeholder link view without metadata for a given URL.
     * @paramLabel metadata
     */
    constructor(metadata: LinkPresentation.LPLinkMetadata);
    /**
     * The metadata from which to generate a rich presentation.
     */
    metadata: LinkPresentation.LPLinkMetadata
    /**
     * Initializes a placeholder link view without metadata for a given URL.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes a placeholder link view without metadata for a given URL.
     */
    constructor();
}