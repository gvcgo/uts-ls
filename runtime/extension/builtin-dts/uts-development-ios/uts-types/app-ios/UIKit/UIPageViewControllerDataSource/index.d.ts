import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The 
 protocol is adopted by an object that provides view controllers to the page view controller on an as-needed basis, in response to navigation gestures.
 */
export interface UIPageViewControllerDataSource<UIPageViewControllerDataSource> extends NSObjectProtocol{
    /**
     * Returns the view controller after the given view controller.
     * @paramLabel _
     * @paramLabel viewControllerBefore
     */
    pageViewController<UIPageViewControllerDataSource>(param1: UIKit.UIPageViewController, viewControllerBefore: UIKit.UIViewController): UIKit.UIViewController;
    /**
     * Returns the view controller after the given view controller.
     * @paramLabel _
     * @paramLabel viewControllerAfter
     */
    pageViewController<UIPageViewControllerDataSource>(param1: UIKit.UIPageViewController, viewControllerAfter: UIKit.UIViewController): UIKit.UIViewController;
    /**
     * Returns the number of items to be reflected in the page indicator.
     * @paramLabel for
     */
    presentationCount<UIPageViewControllerDataSource>(_for: UIKit.UIPageViewController): Swift.Int;
    /**
     * Returns the index of the selected item to be reflected in the page indicator.
     * @paramLabel for
     */
    presentationIndex<UIPageViewControllerDataSource>(_for: UIKit.UIPageViewController): Swift.Int;
}