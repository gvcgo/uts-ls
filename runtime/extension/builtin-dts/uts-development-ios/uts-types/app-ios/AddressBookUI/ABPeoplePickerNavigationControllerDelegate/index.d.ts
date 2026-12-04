import * as Swift from 'Swift';
import * as AddressBookUI from 'AddressBookUI';

/**
 * The 
 protocol describes the interface 
 delegates must adopt to respond to people-picker user events.
 */
export interface ABPeoplePickerNavigationControllerDelegate<ABPeoplePickerNavigationControllerDelegate> extends NSObjectProtocol{
    /**
     * Called after a property has been selected by the user.
     * @paramLabel _
     * @paramLabel didSelectPerson
     */
    peoplePickerNavigationController<ABPeoplePickerNavigationControllerDelegate>(param1: AddressBookUI.ABPeoplePickerNavigationController, didSelectPerson: AnyObject): void;
    /**
     * Called after a property has been selected by the user.
     * @paramLabel _
     * @paramLabel didSelectPerson
     * @paramLabel property
     * @paramLabel identifier
     */
    peoplePickerNavigationController<ABPeoplePickerNavigationControllerDelegate>(param1: AddressBookUI.ABPeoplePickerNavigationController, didSelectPerson: AnyObject, property: Swift.Int32, identifier: Swift.Int32): void;
    /**
     * Sent when the user taps Cancel.
     * @paramLabel _
     */
    peoplePickerNavigationControllerDidCancel<ABPeoplePickerNavigationControllerDelegate>(param1: AddressBookUI.ABPeoplePickerNavigationController): void;
    /**
     * Called after a property has been selected by the user.
     * @paramLabel _
     * @paramLabel shouldContinueAfterSelectingPerson
     */
    peoplePickerNavigationController<ABPeoplePickerNavigationControllerDelegate>(param1: AddressBookUI.ABPeoplePickerNavigationController, shouldContinueAfterSelectingPerson: AnyObject): Swift.Bool;
    /**
     * Called after a property has been selected by the user.
     * @paramLabel _
     * @paramLabel shouldContinueAfterSelectingPerson
     * @paramLabel property
     * @paramLabel identifier
     */
    peoplePickerNavigationController<ABPeoplePickerNavigationControllerDelegate>(param1: AddressBookUI.ABPeoplePickerNavigationController, shouldContinueAfterSelectingPerson: AnyObject, property: Swift.Int32, identifier: Swift.Int32): Swift.Bool;
}