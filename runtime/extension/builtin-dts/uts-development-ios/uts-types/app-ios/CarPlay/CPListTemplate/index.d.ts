import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays and manages a list of items.
 */
export class CPListTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a sectioned list template that optionally displays the assistant cell.
     * @paramLabel title
     * @paramLabel sections
     */
    constructor(title: Swift.String, sections: CarPlay.CPListSection[]);
    /**
     * Creates a sectioned list template that optionally displays the assistant cell.
     * @paramLabel title
     * @paramLabel sections
     * @paramLabel assistantCellConfiguration
     */
    constructor(title: Swift.String, sections: CarPlay.CPListSection[], assistantCellConfiguration: CarPlay.CPAssistantCellConfiguration);
    /**
     * The object that serves as the delegate to the list template.
     */
    delegate: CarPlay.CPListTemplateDelegate
    /**
     * The maximum number of items, across all sections, that the template can display.
     */
    static maximumItemCount: Swift.Int
    /**
     * The maximum number of sections that the template can display.
     */
    static maximumSectionCount: Swift.Int
    /**
     * The sections that the list displays.
     */
    sections: CarPlay.CPListSection[]
    /**
     * The title that the navigation bar displays when the template is visible.
     */
    title: Swift.String
    /**
     * Adds, removes, reorders, or updates the list’s sections.
     * @paramLabel _
     */
    updateSections(param1: CarPlay.CPListSection[]): void;
    /**
     * The number of sections in the list.
     */
    sectionCount: Swift.Int
    /**
     * The total number of items, across all sections, in the list.
     */
    itemCount: Swift.Int
    /**
     * Returns the index path for the specified item.
     * @paramLabel for
     */
    indexPath(_for: CarPlay.CPListTemplateItem): Foundation.IndexPath;
    /**
     * An array of title variants for the template’s empty view.
     */
    emptyViewTitleVariants: Swift.String[]
    /**
     * An array of subtitle variants for the template’s empty view.
     */
    emptyViewSubtitleVariants: Swift.String[]
    /**
     * The object that provides the configuration attributes for the assistant cell.
     */
    assistantCellConfiguration: CarPlay.CPAssistantCellConfiguration
}