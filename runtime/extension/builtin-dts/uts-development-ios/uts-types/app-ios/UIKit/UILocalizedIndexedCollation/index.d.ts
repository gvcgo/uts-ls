import * as UIKit from 'UIKit';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object that organizes, sorts, and localizes the data for a table view that has a section index.
 */
export class UILocalizedIndexedCollation extends ObjectiveC.NSObject{
    /**
     * Returns an indexed-collation instance for the current table view.
     */
    static current(): UILocalizedIndexedCollation;
    /**
     * Returns the list of section titles for the table view. 
     */
    sectionTitles: Swift.String[]
    /**
     * Returns the list of section-index titles for the table view.
     */
    sectionIndexTitles: Swift.String[]
    /**
     * Returns the section that the table view should scroll to for the given index title.
     * @paramLabel forSectionIndexTitle
     */
    section(forSectionIndexTitle: Swift.Int): Swift.Int;
    /**
     * Returns the section that the table view should scroll to for the given index title.
     * @paramLabel for
     * @paramLabel collationStringSelector
     */
    section(_for: any, collationStringSelector: ObjectiveC.Selector): Swift.Int;
    /**
     * Sorts the objects within a section by their localized titles.
     * @paramLabel from
     * @paramLabel collationStringSelector
     */
    sortedArray(from: any[], collationStringSelector: ObjectiveC.Selector): any[];
    constructor();
}