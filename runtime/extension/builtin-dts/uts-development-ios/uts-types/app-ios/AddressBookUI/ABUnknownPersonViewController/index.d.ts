import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AddressBookUI from 'AddressBookUI';

/**
 * The 
 class (whose instances are known as 
) implements a view controller used to create a person record from a set of person properties.
 */
export class ABUnknownPersonViewController extends UIKit.UIViewController{
    /**
     * The unknown-person view controller delegate.
     */
    unknownPersonViewDelegate: AddressBookUI.ABUnknownPersonViewControllerDelegate
    /**
     * Optional. The address book database that the person record is added to.
     */
    addressBook: AnyObject
    /**
     * Specifies a person record whose properties are displayed by the view controller.
     */
    displayedPerson: AnyObject
    /**
     * Provides a value that is displayed instead of the first and last name.
     */
    alternateName: Swift.String
    /**
     * Text displayed below 
.
     */
    message: Swift.String
    /**
     * Specifies whether buttons appear to let the user perform actions such as sharing the contact, initiating a FaceTime call, or sending a text message.
     */
    allowsActions: Swift.Bool
    /**
     * Specifies whether the user can add the properties displayed by the unknown-person view controller to the address book database, either as a new contact or by adding them to an existing contact.
     */
    allowsAddingToAddressBook: Swift.Bool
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