export * from "./SelfSizingInvalidation"
export * from "./SeparatorInsetReference"
export * from "./RowAnimation"
export * from "./ScrollPosition"
export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A view that presents data using rows in a single column.
 */
export class UITableView extends UIKit.UIScrollView{
    /**
     * Creates a table view object from data in an unarchiver.
     * @paramLabel frame
     * @paramLabel style
     */
    constructor(frame: CoreFoundation.CGRect, style: UIKit.UITableView.Style);
    /**
     * Creates a table view object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The style of the table view.
     */
    style: UIKit.UITableView.Style
    /**
     * The object that acts as the data source of the table view.
     */
    dataSource: UIKit.UITableViewDataSource
    /**
     * The object that acts as the delegate of the table view.
     */
    delegate: UIKit.UITableViewDelegate
    /**
     * The object that acts as the prefetching data source for the table view, receiving notifications of upcoming cell data requirements.
     */
    prefetchDataSource: UIKit.UITableViewDataSourcePrefetching
    /**
     * A Boolean value that indicates whether to allow cell and data prefetching.
     */
    isPrefetchingEnabled: Swift.Bool
    /**
     * The delegate object that manages the dragging of items from the table view.
     */
    dragDelegate: UIKit.UITableViewDragDelegate
    /**
     * The delegate object that manages the dropping of content into the table view.
     */
    dropDelegate: UIKit.UITableViewDropDelegate
    /**
     * The default height in points of each row in the table view.
     */
    rowHeight: CoreGraphics.CGFloat
    /**
     * The height of section headers in the table view.
     */
    sectionHeaderHeight: CoreGraphics.CGFloat
    /**
     * The height of section footers in the table view.
     */
    sectionFooterHeight: CoreGraphics.CGFloat
    /**
     * The estimated height of rows in the table view.
     */
    estimatedRowHeight: CoreGraphics.CGFloat
    /**
     * The estimated height of section headers in the table view.
     */
    estimatedSectionHeaderHeight: CoreGraphics.CGFloat
    /**
     * The estimated height of section footers in the table view.
     */
    estimatedSectionFooterHeight: CoreGraphics.CGFloat
    /**
     * The height for empty rows that fill the table view.
     */
    fillerRowHeight: CoreGraphics.CGFloat
    /**
     * The amount of padding above each section header.
     */
    sectionHeaderTopPadding: CoreGraphics.CGFloat
    /**
     * The default inset of cell separators.
     */
    separatorInset: UIKit.UIEdgeInsets
    /**
     * An indicator of how to interpret the separator inset value.
     */
    separatorInsetReference: UIKit.UITableView.SeparatorInsetReference
    /**
     * The mode that the table view uses for invalidating the size of self-sizing cells.
     */
    selfSizingInvalidation: UIKit.UITableView.SelfSizingInvalidation
    /**
     * The background view of the table view.
     */
    backgroundView: UIKit.UIView
    /**
     * The table view’s context menu interaction.
     */
    contextMenuInteraction: UIKit.UIContextMenuInteraction
    /**
     * The number of sections in the table view.
     */
    numberOfSections: Swift.Int
    /**
     * Returns the number of rows (table cells) in a specified section.
     * @paramLabel inSection
     */
    numberOfRows(inSection: Swift.Int): Swift.Int;
    /**
     * Returns the drawing area for a specified section of the table view.
     * @paramLabel forSection
     */
    rect(forSection: Swift.Int): CoreFoundation.CGRect;
    /**
     * Returns the drawing area for the header of the specified section.
     * @paramLabel inSection
     */
    rectForHeader(inSection: Swift.Int): CoreFoundation.CGRect;
    /**
     * Returns the drawing area for the footer of the specified section.
     * @paramLabel inSection
     */
    rectForFooter(inSection: Swift.Int): CoreFoundation.CGRect;
    /**
     * Returns the drawing area for a row that an index path identifies.
     * @paramLabel at
     */
    rectForRow(at: Foundation.IndexPath): CoreFoundation.CGRect;
    /**
     * Returns an index path that identifies the row and section at the specified point.
     * @paramLabel at
     */
    indexPathForRow(at: CoreFoundation.CGPoint): Foundation.IndexPath;
    /**
     * Returns an index path that represents the row and section of a specified table-view cell.
     * @paramLabel for
     */
    indexPath(_for: UIKit.UITableViewCell): Foundation.IndexPath;
    /**
     * Returns an array of index paths, each representing a row that the specified rectangle encloses.
     * @paramLabel in
     */
    indexPathsForRows(_in: CoreFoundation.CGRect): Foundation.IndexPath[];
    /**
     * Returns the table cell at the index path you specify.
     * @paramLabel at
     */
    cellForRow(at: Foundation.IndexPath): UIKit.UITableViewCell;
    /**
     * The table cells that are visible in the table view.
     */
    visibleCells: UIKit.UITableViewCell[]
    /**
     * An array of index paths, each identifying a visible row in the table view.
     */
    indexPathsForVisibleRows: Foundation.IndexPath[]
    /**
     * Returns the header view for the specified section.
     * @paramLabel forSection
     */
    headerView(forSection: Swift.Int): UIKit.UITableViewHeaderFooterView;
    /**
     * Returns the footer view for the specified section.
     * @paramLabel forSection
     */
    footerView(forSection: Swift.Int): UIKit.UITableViewHeaderFooterView;
    /**
     * Scrolls through the table view until a row that an index path identifies is at a particular location on the screen.
     * @paramLabel at
     * @paramLabel at
     * @paramLabel animated
     */
    scrollToRow(at: Foundation.IndexPath, at: UIKit.UITableView.ScrollPosition, animated: Swift.Bool): void;
    /**
     * Scrolls the table view so that the selected row nearest to a specified position in the table view is at that position.
     * @paramLabel at
     * @paramLabel animated
     */
    scrollToNearestSelectedRow(at: UIKit.UITableView.ScrollPosition, animated: Swift.Bool): void;
    /**
     * Animates multiple insert, delete, reload, and move operations as a group.
     * @paramLabel _
     * @paramLabel completion
     */
    performBatchUpdates(param1: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Begins a series of method calls that insert, delete, or select rows and sections of the table view.
     */
    beginUpdates(): void;
    /**
     * Concludes a series of method calls that insert, delete, select, or reload rows and sections of the table view.
     */
    endUpdates(): void;
    /**
     * Inserts one or more sections in the table view, with an option to animate the insertion.
     * @paramLabel _
     * @paramLabel with
     */
    insertSections(param1: Foundation.IndexSet, _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Deletes one or more sections in the table view, with an option to animate the deletion.
     * @paramLabel _
     * @paramLabel with
     */
    deleteSections(param1: Foundation.IndexSet, _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Moves a section to a new location in the table view.
     * @paramLabel _
     * @paramLabel toSection
     */
    moveSection(param1: Swift.Int, toSection: Swift.Int): void;
    /**
     * Reloads the specified sections using the provided animation effect.
     * @paramLabel _
     * @paramLabel with
     */
    reloadSections(param1: Foundation.IndexSet, _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Inserts rows in the table view at the locations that an array of index paths identifies, with an option to animate the insertion.
     * @paramLabel at
     * @paramLabel with
     */
    insertRows(at: Foundation.IndexPath[], _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Deletes the rows that an array of index paths identifies, with an option to animate the deletion.
     * @paramLabel at
     * @paramLabel with
     */
    deleteRows(at: Foundation.IndexPath[], _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Moves the row at a specified location to a destination location.
     * @paramLabel at
     * @paramLabel to
     */
    moveRow(at: Foundation.IndexPath, to: Foundation.IndexPath): void;
    /**
     * Reloads the specified rows using the provided animation effect.
     * @paramLabel at
     * @paramLabel with
     */
    reloadRows(at: Foundation.IndexPath[], _with: UIKit.UITableView.RowAnimation): void;
    /**
     * Updates the data for the rows at the index paths you specify, preserving the existing cells for the rows.
     * @paramLabel at
     */
    reconfigureRows(at: Foundation.IndexPath[]): void;
    /**
     * A Boolean value that indicates whether the table view’s appearance contains changes that aren’t present in its data source.
     */
    hasUncommittedUpdates: Swift.Bool
    /**
     * Reloads the rows and sections of the table view.
     */
    reloadData(): void;
    /**
     * Reloads the items in the index bar along the right side of the table view.
     */
    reloadSectionIndexTitles(): void;
    /**
     * A Boolean value that determines whether the table view is in editing mode.
     */
    isEditing: Swift.Bool
    /**
     * Toggles the table view into and out of editing mode.
     * @paramLabel _
     * @paramLabel animated
     */
    setEditing(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * A Boolean value that determines whether users can select a row.
     */
    allowsSelection: Swift.Bool
    /**
     * A Boolean value that determines whether users can select cells while the table view is in editing mode.
     */
    allowsSelectionDuringEditing: Swift.Bool
    /**
     * A Boolean value that determines whether users can select more than one row outside of editing mode.
     */
    allowsMultipleSelection: Swift.Bool
    /**
     * A Boolean value that controls whether users can select more than one cell simultaneously in editing mode.
     */
    allowsMultipleSelectionDuringEditing: Swift.Bool
    /**
     * An index path that identifies the row and section of the selected row.
     */
    indexPathForSelectedRow: Foundation.IndexPath
    /**
     * The index paths that represent the selected rows.
     */
    indexPathsForSelectedRows: Foundation.IndexPath[]
    /**
     * Selects a row in the table view that an index path identifies, optionally scrolling the row to a location in the table view.
     * @paramLabel at
     * @paramLabel animated
     * @paramLabel scrollPosition
     */
    selectRow(at: Foundation.IndexPath, animated: Swift.Bool, scrollPosition: UIKit.UITableView.ScrollPosition): void;
    /**
     * Deselects a row that an index path identifies, with an option to animate the deselection.
     * @paramLabel at
     * @paramLabel animated
     */
    deselectRow(at: Foundation.IndexPath, animated: Swift.Bool): void;
    /**
     * The number of table rows at which to display the index list on the right edge of the table.
     */
    sectionIndexMinimumDisplayRowCount: Swift.Int
    /**
     * The color to use for the table view’s index text.
     */
    sectionIndexColor: UIKit.UIColor
    /**
     * The color to use for the background of the table view’s section index.
     */
    sectionIndexBackgroundColor: UIKit.UIColor
    /**
     * The color to use for the table view’s index background area.
     */
    sectionIndexTrackingBackgroundColor: UIKit.UIColor
    /**
     * The style for table cells to use as separators.
     */
    separatorStyle: UIKit.UITableViewCell.SeparatorStyle
    /**
     * The color of separator rows in the table view.
     */
    separatorColor: UIKit.UIColor
    /**
     * The effect to apply to table separators.
     */
    separatorEffect: UIKit.UIVisualEffect
    /**
     * A Boolean value that indicates whether the cell margins derive from the width of the readable content guide.
     */
    cellLayoutMarginsFollowReadableWidth: Swift.Bool
    /**
     * A Boolean value that indicates whether the table view adjusts the content views of its cells, headers, and footers to fit within the safe area.
     */
    insetsContentViewsToSafeArea: Swift.Bool
    /**
     * The view that displays above the table’s content.
     */
    tableHeaderView: UIKit.UIView
    /**
     * The view that displays below the table’s content.
     */
    tableFooterView: UIKit.UIView
    /**
     * Returns a reusable table-view cell object after locating it by its identifier.
     * @paramLabel withIdentifier
     */
    dequeueReusableCell(withIdentifier: Swift.String): UIKit.UITableViewCell;
    /**
     * Returns a reusable table-view cell object after locating it by its identifier.
     * @paramLabel withIdentifier
     * @paramLabel for
     */
    dequeueReusableCell(withIdentifier: Swift.String, _for: Foundation.IndexPath): UIKit.UITableViewCell;
    /**
     * Returns a reusable header or footer view after locating it by its identifier.
     * @paramLabel withIdentifier
     */
    dequeueReusableHeaderFooterView(withIdentifier: Swift.String): UIKit.UITableViewHeaderFooterView;
    /**
     * Registers a class to use in creating new table header or footer views.
     * @paramLabel _
     * @paramLabel forCellReuseIdentifier
     */
    register(param1: UIKit.UINib, forCellReuseIdentifier: Swift.String): void;
    /**
     * Registers a class to use in creating new table header or footer views.
     * @paramLabel _
     * @paramLabel forCellReuseIdentifier
     */
    register(param1: Swift.AnyObject.Type, forCellReuseIdentifier: Swift.String): void;
    /**
     * Registers a class to use in creating new table header or footer views.
     * @paramLabel _
     * @paramLabel forHeaderFooterViewReuseIdentifier
     */
    register(param1: UIKit.UINib, forHeaderFooterViewReuseIdentifier: Swift.String): void;
    /**
     * Registers a class to use in creating new table header or footer views.
     * @paramLabel _
     * @paramLabel forHeaderFooterViewReuseIdentifier
     */
    register(param1: Swift.AnyObject.Type, forHeaderFooterViewReuseIdentifier: Swift.String): void;
    /**
     * A Boolean value that indicates whether the table view automatically returns the focus to the cell at the last focused index path.
     */
    remembersLastFocusedIndexPath: Swift.Bool
    /**
     * A Boolean value that triggers an automatic selection when focus moves to a cell.
     */
    selectionFollowsFocus: Swift.Bool
    /**
     * A Boolean value that determines whether the table view allows its cells to become focused.
     */
    allowsFocus: Swift.Bool
    /**
     * A Boolean value that determines whether the table view allows its cells to become focused in edit mode.
     */
    allowsFocusDuringEditing: Swift.Bool
    /**
     * A Boolean value that indicates whether the table view supports dragging content.
     */
    dragInteractionEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the table view is currently tracking a drag session.
     */
    hasActiveDrag: Swift.Bool
    /**
     * A Boolean value that indicates whether the table view is currently tracking a drop session.
     */
    hasActiveDrop: Swift.Bool
    /**
     * Creates a table view object from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a table view object from data in an unarchiver.
     */
    constructor();
    /**
     * A constant for adding the magnifying glass icon to the section index of a table view.
     */
    static indexSearch: Swift.String
    /**
     * A constant representing the default value for a given dimension.
     */
    static automaticDimension: CoreGraphics.CGFloat
    /**
     * A notification that posts when the selected row in the posting table view changes.
     */
    static selectionDidChangeNotification: Foundation.NSNotification.Name
}