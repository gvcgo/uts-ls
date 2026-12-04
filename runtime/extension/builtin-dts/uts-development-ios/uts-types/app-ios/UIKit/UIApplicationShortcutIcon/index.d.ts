export * from "./IconType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An image you can optionally associate with a Home Screen quick action to improve its appearance and usability.
 */
export class UIApplicationShortcutIcon extends ObjectiveC.NSObject{
    /**
     * Creates a Home Screen quick action icon from the picture for a contact or a monogram of the contact name if the picture is unavailable.
     * @paramLabel type
     */
    constructor(type: UIKit.UIApplicationShortcutIcon.IconType);
    /**
     * Creates a Home Screen quick action icon from the picture for a contact or a monogram of the contact name if the picture is unavailable.
     * @paramLabel templateImageName
     */
    constructor(templateImageName: Swift.String);
    /**
     * Creates a Home Screen quick action icon from the picture for a contact or a monogram of the contact name if the picture is unavailable.
     * @paramLabel systemImageName
     */
    constructor(systemImageName: Swift.String);
    /**
     * Creates a Home Screen quick action icon from the picture for a contact or a monogram of the contact name if the picture is unavailable.
     */
    constructor();
}