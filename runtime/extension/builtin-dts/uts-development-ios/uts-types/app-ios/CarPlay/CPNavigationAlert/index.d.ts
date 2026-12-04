export * from "./DismissalContext"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * An alert that displays map- or navigation-related information to the user.
 */
export class CPNavigationAlert extends ObjectiveC.NSObject{
    /**
     * Creates a navigation alert.
     * @paramLabel titleVariants
     * @paramLabel subtitleVariants
     * @paramLabel imageSet
     * @paramLabel primaryAction
     * @paramLabel secondaryAction
     * @paramLabel duration
     */
    constructor(titleVariants: Swift.String[], subtitleVariants: Swift.String[], imageSet: CarPlay.CPImageSet, primaryAction: CarPlay.CPAlertAction, secondaryAction: CarPlay.CPAlertAction, duration: Swift.Double);
    /**
     * Creates a navigation alert.
     * @paramLabel titleVariants
     * @paramLabel subtitleVariants
     * @paramLabel image
     * @paramLabel primaryAction
     * @paramLabel secondaryAction
     * @paramLabel duration
     */
    constructor(titleVariants: Swift.String[], subtitleVariants: Swift.String[], image: UIKit.UIImage, primaryAction: CarPlay.CPAlertAction, secondaryAction: CarPlay.CPAlertAction, duration: Swift.Double);
    /**
     * Updates title and subtitle variants.
     * @paramLabel _
     * @paramLabel subtitleVariants
     */
    updateTitleVariants(param1: Swift.String[], subtitleVariants: Swift.String[]): void;
    /**
     * An array of title strings.
     */
    titleVariants: Swift.String[]
    /**
     * An array of subtitle strings.
     */
    subtitleVariants: Swift.String[]
    /**
     * An image set displayed in the navigation alert.
     */
    imageSet: CarPlay.CPImageSet
    /**
     * An image displayed in the navigation alert.
     */
    image: UIKit.UIImage
    /**
     * The primary action, and button, for the navigation alert.
     */
    primaryAction: CarPlay.CPAlertAction
    /**
     * An optional secondary action, and button, for the navigation alert.
     */
    secondaryAction: CarPlay.CPAlertAction
    /**
     * The amount of time, in seconds, that the alert is visible.
     */
    duration: Swift.Double
    /**
     * Creates a navigation alert.
     */
    constructor();
}