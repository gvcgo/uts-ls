import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * An object that describes a single navigation instruction.
 */
export class CPManeuver extends ObjectiveC.NSObject{
    /**
     * An image set that represents the maneuver.
     */
    symbolSet: CarPlay.CPImageSet
    cardBackgroundColor: UIKit.UIColor
    /**
     * An image that represents the maneuver.
     */
    symbolImage: UIKit.UIImage
    /**
     * An image that represents an upcoming junction.
     */
    junctionImage: UIKit.UIImage
    /**
     * An array of instruction variants for the maneuver.
     */
    instructionVariants: Swift.String[]
    /**
     * An object that describes the distance and time remaining before the maneuver completes.
     */
    initialTravelEstimates: CarPlay.CPTravelEstimates
    /**
     * An array of attributed instruction variants for the maneuver.
     */
    attributedInstructionVariants: Foundation.NSAttributedString[]
    /**
     * An image for the CarPlay dashboard that represents the maneuver.
     */
    dashboardSymbolImage: UIKit.UIImage
    /**
     * An image for the CarPlay dashboard that represents an upcoming junction.
     */
    dashboardJunctionImage: UIKit.UIImage
    /**
     * An array of instruction variants for the CarPlay dashboard.
     */
    dashboardInstructionVariants: Swift.String[]
    /**
     * An array of attributed instruction variants for the CarPlay dashboard.
     */
    dashboardAttributedInstructionVariants: Foundation.NSAttributedString[]
    /**
     * An image for notification banners that represents the maneuver.
     */
    notificationSymbolImage: UIKit.UIImage
    /**
     * An array of instruction variants for notification banners. 
     */
    notificationInstructionVariants: Swift.String[]
    /**
     * An array of attributed instruction variants for notification banners.
     */
    notificationAttributedInstructionVariants: Foundation.NSAttributedString[]
    /**
     * A custom object associated with the maneuver.
     */
    userInfo: any
    constructor();
}