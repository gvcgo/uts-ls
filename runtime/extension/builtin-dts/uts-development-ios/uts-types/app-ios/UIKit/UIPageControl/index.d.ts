export * from "./Direction"
export * from "./BackgroundStyle"
export * from "./InteractionState"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A control that displays a horizontal series of dots, each of which corresponds to a page in the app’s document or other data-model entity.
 */
export class UIPageControl extends UIKit.UIControl{
    /**
     * The number of pages the receiver shows (as dots).
     */
    numberOfPages: Swift.Int
    /**
     * The current page, shown by the page control as a white dot.
     */
    currentPage: Swift.Int
    /**
     * A Boolean value that controls whether the page control is hidden when there is only one page.
     */
    hidesForSinglePage: Swift.Bool
    /**
     * The tint color to apply to the page indicator.
     */
    pageIndicatorTintColor: UIKit.UIColor
    /**
     * The tint color to apply to the current page indicator.
     */
    currentPageIndicatorTintColor: UIKit.UIColor
    /**
     * The preferred background style.
     */
    backgroundStyle: UIKit.UIPageControl.BackgroundStyle
    /**
     * The layout direction of the page indicators.
     */
    direction: UIKit.UIPageControl.Direction
    /**
     * The interaction state when the current page changes.
     */
    interactionState: UIKit.UIPageControl.InteractionState
    /**
     * A Boolean value that determines whether the page control allows continuous interaction.
     */
    allowsContinuousInteraction: Swift.Bool
    /**
     * The preferred image for indicators.
     */
    preferredIndicatorImage: UIKit.UIImage
    /**
     * Returns the override image for the indicator of the specified page.
     * @paramLabel forPage
     */
    indicatorImage(forPage: Swift.Int): UIKit.UIImage;
    /**
     * Registers an override image for the indicator of the specified page. 
     * @paramLabel _
     * @paramLabel forPage
     */
    setIndicatorImage(param1: UIKit.UIImage, forPage: Swift.Int): void;
    /**
     * The preferred image for the current page indicator.
     */
    preferredCurrentPageIndicatorImage: UIKit.UIImage
    /**
     * Returns the override image for the current page indicator of the specified page.
     * @paramLabel forPage
     */
    currentPageIndicatorImage(forPage: Swift.Int): UIKit.UIImage;
    /**
     * Registers an override image for the current page indicator of the specified page.
     * @paramLabel _
     * @paramLabel forPage
     */
    setCurrentPageIndicatorImage(param1: UIKit.UIImage, forPage: Swift.Int): void;
    /**
     * Returns the size the receiver’s bounds should be to accommodate the given number of pages.
     * @paramLabel forNumberOfPages
     */
    size(forNumberOfPages: Swift.Int): CoreFoundation.CGSize;
    /**
     * A Boolean value that controls when the current page is displayed.
     */
    defersCurrentPageDisplay: Swift.Bool
    /**
     * Updates the page indicator to the current page. 
     */
    updateCurrentPageDisplay(): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
}