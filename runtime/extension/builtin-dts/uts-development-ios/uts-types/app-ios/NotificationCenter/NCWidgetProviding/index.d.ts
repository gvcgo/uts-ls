import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as NotificationCenter from 'NotificationCenter';

/**
 * The interface for customizing the appearance and behavior of a Today widget.
 */
export interface NCWidgetProviding<NCWidgetProviding> extends NSObjectProtocol{
    /**
     * Called to give a widget an opportunity to update its contents.
     * @paramLabel completionHandler
     */
    widgetPerformUpdate<NCWidgetProviding>(completionHandler: (param0: (NotificationCenter.NCUpdateResult))=> void): void;
    /**
     * Called to give a widget an opportunity to update its contents.
     */
    widgetPerformUpdate<NCWidgetProviding>(): NotificationCenter.NCUpdateResult;
    /**
     * Called when the active display mode changes.
     * @paramLabel _
     * @paramLabel withMaximumSize
     */
    widgetActiveDisplayModeDidChange<NCWidgetProviding>(param1: NotificationCenter.NCWidgetDisplayMode, withMaximumSize: CoreFoundation.CGSize): void;
    /**
     * Called to let a widget accept the default margin inset values or return custom values to use instead.
     * @paramLabel forProposedMarginInsets
     */
    widgetMarginInsets<NCWidgetProviding>(forProposedMarginInsets: UIKit.UIEdgeInsets): UIKit.UIEdgeInsets;
}