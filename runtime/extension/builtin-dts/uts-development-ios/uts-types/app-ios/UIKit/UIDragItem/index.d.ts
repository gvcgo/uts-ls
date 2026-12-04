import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A representation of an underlying data item being dragged from one location to another.
 */
export class UIDragItem extends ObjectiveC.NSObject{
    /**
     * Initializes a new drag item with a specified item provider.
     * @paramLabel itemProvider
     */
    constructor(itemProvider: Foundation.NSItemProvider);
    /**
     * The item provider associated with the drag item.
     */
    itemProvider: Foundation.NSItemProvider
    /**
     * A custom object associated with the drag item.
     */
    localObject: any
    /**
     * A visual preview of the drag item, displayed while the user drags the item across the screen.
     */
    previewProvider: (param0: void)=> UIKit.UIDragPreview
}