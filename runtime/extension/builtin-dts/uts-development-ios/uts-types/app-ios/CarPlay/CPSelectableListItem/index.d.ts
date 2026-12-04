import * as CarPlay from 'CarPlay';

/**
 * A description of a selectable list item.
 */
export interface CPSelectableListItem<CPSelectableListItem> extends CPListTemplateItem, NSObjectProtocol{
    /**
     * An optional closure that CarPlay invokes when the user selects the list item.
     */
    handler: (param0: [CarPlay.CPSelectableListItem, (param0: void)=> void])=> void
}