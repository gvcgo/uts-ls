import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AddressBookUI from 'AddressBookUI';

/**
 * A view controller presenting an interface to create a contact.
 */
export class ABNewPersonViewController extends UIKit.UIViewController{
    /**
     * The delegate of a new-person view controller.
     */
    newPersonViewDelegate: AddressBookUI.ABNewPersonViewControllerDelegate
    /**
     * Optional. The address book to which the new contact is added.
     */
    addressBook: AnyObject
    /**
     * Optional. Specifies the person properties that the new-person view controller pre-fills in its views.
     */
    displayedPerson: AnyObject
    /**
     * Optional. Specifies the group to which to add the new contact on save.
     */
    parentGroup: AnyObject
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