import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that an activity view controller uses to retrieve the data items to act on.
 */
export interface UIActivityItemSource<UIActivityItemSource> extends NSObjectProtocol{
    /**
     * Returns the placeholder object for the data.
     * @paramLabel _
     */
    activityViewControllerPlaceholderItem<UIActivityItemSource>(param1: UIKit.UIActivityViewController): any;
    /**
     * For activities that support a preview image, returns a thumbnail preview image for the item.
     * @paramLabel _
     * @paramLabel itemForActivityType
     */
    activityViewController<UIActivityItemSource>(param1: UIKit.UIActivityViewController, itemForActivityType: UIKit.UIActivity.ActivityType): any;
    /**
     * For activities that support a preview image, returns a thumbnail preview image for the item.
     * @paramLabel _
     * @paramLabel subjectForActivityType
     */
    activityViewController<UIActivityItemSource>(param1: UIKit.UIActivityViewController, subjectForActivityType: UIKit.UIActivity.ActivityType): Swift.String;
    /**
     * For activities that support a preview image, returns a thumbnail preview image for the item.
     * @paramLabel _
     * @paramLabel dataTypeIdentifierForActivityType
     */
    activityViewController<UIActivityItemSource>(param1: UIKit.UIActivityViewController, dataTypeIdentifierForActivityType: UIKit.UIActivity.ActivityType): Swift.String;
    /**
     * For activities that support a preview image, returns a thumbnail preview image for the item.
     * @paramLabel _
     * @paramLabel thumbnailImageForActivityType
     * @paramLabel suggestedSize
     */
    activityViewController<UIActivityItemSource>(param1: UIKit.UIActivityViewController, thumbnailImageForActivityType: UIKit.UIActivity.ActivityType, suggestedSize: CoreFoundation.CGSize): UIKit.UIImage;
}