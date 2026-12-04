import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A container that groups your list items into sections.
 */
export class CPListSection extends ObjectiveC.NSObject{
    /**
     * Creates a section with list items, a header, a section index title, and section header details.
     * @paramLabel items
     * @paramLabel header
     * @paramLabel headerSubtitle
     * @paramLabel headerImage
     * @paramLabel headerButton
     * @paramLabel sectionIndexTitle
     */
    constructor(items: CarPlay.CPListTemplateItem[], header: Swift.String, headerSubtitle: Swift.String, headerImage: UIKit.UIImage, headerButton: CarPlay.CPButton, sectionIndexTitle: Swift.String);
    /**
     * The section’s header text.
     */
    header: Swift.String
    /**
     * A string that the header displays as a subtitle.
     */
    headerSubtitle: Swift.String
    /**
     * An image that the section header displays.
     */
    headerImage: UIKit.UIImage
    /**
     * A button that the section header displays.
     */
    headerButton: CarPlay.CPButton
    /**
     * The section’s index title.
     */
    sectionIndexTitle: Swift.String
    /**
     * The list of items for the section.
     */
    items: CarPlay.CPListTemplateItem[]
    /**
     * Returns the index of the specified item.
     * @paramLabel of
     */
    index(of: CarPlay.CPListTemplateItem): Swift.Int;
    /**
     * Returns the item at the specified index.
     * @paramLabel at
     */
    item(at: Swift.Int): CarPlay.CPListTemplateItem;
    /**
     * Creates a section with list items, a header, a section index title, and section header details.
     * @paramLabel items
     */
    constructor(items: CarPlay.CPListItem[]);
    /**
     * Creates a section with list items, a header, a section index title, and section header details.
     * @paramLabel items
     */
    constructor(items: CarPlay.CPListTemplateItem[]);
    /**
     * Creates a section with list items, a header, a section index title, and section header details.
     * @paramLabel items
     * @paramLabel header
     * @paramLabel sectionIndexTitle
     */
    constructor(items: CarPlay.CPListItem[], header: Swift.String, sectionIndexTitle: Swift.String);
    /**
     * Creates a section with list items, a header, a section index title, and section header details.
     * @paramLabel items
     * @paramLabel header
     * @paramLabel sectionIndexTitle
     */
    constructor(items: CarPlay.CPListTemplateItem[], header: Swift.String, sectionIndexTitle: Swift.String);
}