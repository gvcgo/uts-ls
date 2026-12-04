import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An immutable collection of values representing different aspects of an item for an extension to act upon.
 */
export class NSExtensionItem extends ObjectiveC.NSObject{
    /**
     * An optional title for the item.
     */
    attributedTitle: Foundation.NSAttributedString
    /**
     * An optional string describing the extension item content.
     */
    attributedContentText: Foundation.NSAttributedString
    /**
     * An optional array of media data associated with the extension item.
     */
    attachments: Foundation.NSItemProvider[]
    /**
     * An optional dictionary of keys and values corresponding to the extension item’s properties.
     */
    userInfo: 
    constructor();
}