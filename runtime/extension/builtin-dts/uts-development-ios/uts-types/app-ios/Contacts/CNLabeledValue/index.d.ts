import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Contacts from 'Contacts';
import * as Swift from 'Swift';

export class CNLabeledValue<ValueType> extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the labeled value object.
     */
    identifier: Swift.String
    /**
     * The label for a contact property value.
     */
    label: Swift.String
    /**
     * A contact property value.
     */
    value: ValueType
    /**
     * Returns a new labeled value identifier.
     * @paramLabel label
     * @paramLabel value
     */
    constructor<ValueType>(label: Swift.String, value: ValueType);
    /**
     * Returns a labeled value object with the specified label and value with the existing identifier.
     * @paramLabel _
     */
    settingLabel<ValueType>(param1: Swift.String): CNLabeledValue;
    /**
     * Returns a new value for an existing label and identifier.
     * @paramLabel _
     */
    settingValue<ValueType>(param1: ValueType): CNLabeledValue;
    /**
     * Returns a labeled value object with the specified label and value with the existing identifier.
     * @paramLabel _
     * @paramLabel value
     */
    settingLabel<ValueType>(param1: Swift.String, value: ValueType): CNLabeledValue;
    /**
     * Returns a localized string for the specified label.
     * @paramLabel forLabel
     */
    static localizedString<ValueType>(forLabel: Swift.String): Swift.String;
    /**
     * Returns a new labeled value identifier.
     */
    constructor<ValueType>();
}