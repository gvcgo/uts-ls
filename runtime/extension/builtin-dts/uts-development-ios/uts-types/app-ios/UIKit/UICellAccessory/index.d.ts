export * from "./AccessoryType"
export * from "./CustomViewConfiguration"
export * from "./Placement"
export * from "./LabelOptions"
export * from "./PopUpMenuOptions"
export * from "./OutlineDisclosureOptions"
export * from "./MultiselectOptions"
export * from "./ReorderOptions"
export * from "./InsertOptions"
export * from "./DeleteOptions"
export * from "./CheckmarkOptions"
export * from "./DetailOptions"
export * from "./DisclosureIndicatorOptions"
export * from "./LayoutDimension"
export * from "./DisplayedState"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An accessory in a collection view list cell.
 */
export class UICellAccessory{
    /**
     * Creates a disclosure indicator system accessory with the specified display state and configuration options.
     * @paramLabel displayed
     * @paramLabel options
     */
    static disclosureIndicator(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.DisclosureIndicatorOptions): UIKit.UICellAccessory;
    /**
     * Creates a detail system accessory with the specified display state, configuration options, and optional action handler.
     * @paramLabel displayed
     * @paramLabel options
     * @paramLabel actionHandler
     */
    static detail(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.DetailOptions, actionHandler: (param0: void)=> void): UIKit.UICellAccessory;
    /**
     * Creates a checkmark system accessory with the specified display state and configuration options.
     * @paramLabel displayed
     * @paramLabel options
     */
    static checkmark(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.CheckmarkOptions): UIKit.UICellAccessory;
    /**
     * Creates a delete system accessory with the specified display state, configuration options, and optional action handler.
     * @paramLabel displayed
     * @paramLabel options
     * @paramLabel actionHandler
     */
    static delete(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.DeleteOptions, actionHandler: (param0: void)=> void): UIKit.UICellAccessory;
    /**
     * Creates an insert system accessory with the specified display state, configuration options, and optional action handler.
     * @paramLabel displayed
     * @paramLabel options
     * @paramLabel actionHandler
     */
    static insert(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.InsertOptions, actionHandler: (param0: void)=> void): UIKit.UICellAccessory;
    /**
     * Creates a reorder system accessory with the specified display state and configuration options.
     * @paramLabel displayed
     * @paramLabel options
     */
    static reorder(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.ReorderOptions): UIKit.UICellAccessory;
    /**
     * Creates a multiselect system accessory with the specified display state and configuration options.
     * @paramLabel displayed
     * @paramLabel options
     */
    static multiselect(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.MultiselectOptions): UIKit.UICellAccessory;
    /**
     * Creates an outline disclosure system accessory with the specified display state, configuration options, and optional action handler.
     * @paramLabel displayed
     * @paramLabel options
     * @paramLabel actionHandler
     */
    static outlineDisclosure(displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.OutlineDisclosureOptions, actionHandler: (param0: void)=> void): UIKit.UICellAccessory;
    /**
     * Creates a popup menu system accessory with the specified menu, display state, configuration options, and optional selection handler.
     * @paramLabel _
     * @paramLabel displayed
     * @paramLabel options
     * @paramLabel selectedElementDidChangeHandler
     */
    static popUpMenu(param1: UIKit.UIMenu, displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.PopUpMenuOptions, selectedElementDidChangeHandler: (param0: (UIKit.UIMenu))=> void): UIKit.UICellAccessory;
    /**
     * Creates a label system accessory with the specified text, display state, and configuration options.
     * @paramLabel text
     * @paramLabel displayed
     * @paramLabel options
     */
    static label(text: Swift.String, displayed: UIKit.UICellAccessory.DisplayedState, options: UIKit.UICellAccessory.LabelOptions): UIKit.UICellAccessory;
    /**
     * Creates a custom view accessory.
     * @paramLabel configuration
     */
    static customView(configuration: UIKit.UICellAccessory.CustomViewConfiguration): UIKit.UICellAccessory;
    /**
     * The type of the cell accessory.
     */
    accessoryType: UIKit.UICellAccessory.AccessoryType
}