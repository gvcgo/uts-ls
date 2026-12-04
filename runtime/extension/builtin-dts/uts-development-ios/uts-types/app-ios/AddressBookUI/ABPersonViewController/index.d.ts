import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AddressBookUI from 'AddressBookUI';

/**
 * The 
 class (whose instances are known as 
) implements the view used to display a person record (
).
 */
export class ABPersonViewController extends UIKit.UIViewController{
    /**
     * The person-view controller delegate.
     */
    personViewDelegate: AddressBookUI.ABPersonViewControllerDelegate
    /**
     * Optional. The address book from which to obtain the contact to display.
     */
    addressBook: AnyObject
    /**
     * The person displayed by the person view.
     */
    displayedPerson: AnyObject
    /**
     * Identifies the set of properties (such as name or telephone number) of 
 the receiver displays.
     */
    displayedProperties: Foundation.NSNumber[]
    /**
     * Specifies whether the user can edit the person’s information.
     */
    allowsEditing: Swift.Bool
    /**
     * Specifies whether the to display buttons for actions such as sending a text message or initiating a FaceTime call.
     */
    allowsActions: Swift.Bool
    /**
     * Indicates whether the person view should display data from person records that are linked with the person record being displayed.
     */
    shouldShowLinkedPeople: Swift.Bool
    /**
     * Specifies whether to highlight a particular property of the displayed person.
     * @paramLabel _
     * @paramLabel withIdentifier
     */
    setHighlightedItemForProperty(param1: Swift.Int32, withIdentifier: Swift.Int32): void;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}