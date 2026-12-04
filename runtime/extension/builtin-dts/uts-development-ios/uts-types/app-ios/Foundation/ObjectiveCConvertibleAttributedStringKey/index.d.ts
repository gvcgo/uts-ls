import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Self from 'Self';

/**
 * A protocol that defines Objective-C interoperability with an attribute key’s value type.
 */
export interface ObjectiveCConvertibleAttributedStringKey<ObjectiveCConvertibleAttributedStringKey, Self.ObjectiveCValue> extends AttributedStringKey{
    /**
     * Returns an Objective-C typed value for a given value of this key’s type.
     * @paramLabel for
     */
    /**
     * Returns a value of this key’s type for a given Objective-C value.
     * @paramLabel for
     */
    /**
     * Returns an Objective-C typed value for a given value of this key’s type.
     * @paramLabel for
     */
    /**
     * Returns a value of this key’s type for a given Objective-C value.
     * @paramLabel for
     */
    /**
     * Returns an Objective-C typed value for a given value of this key’s type.
     * @paramLabel for
     */
    /**
     * Returns a value of this key’s type for a given Objective-C value.
     * @paramLabel for
     */
}

export namespace ObjectiveCConvertibleAttributedStringKey{
    export function objectiveCValue<ObjectiveCConvertibleAttributedStringKey>(_for: Self.Value): Self.ObjectiveCValue;
    export function value<ObjectiveCConvertibleAttributedStringKey>(_for: Self.ObjectiveCValue): Self.Value;
    export function objectiveCValue<ObjectiveCConvertibleAttributedStringKey, Self.Value>(_for: Self.Value): Self.ObjectiveCValue;
    export function value<ObjectiveCConvertibleAttributedStringKey, Self.Value>(_for: Self.ObjectiveCValue): Self.Value;
    export function objectiveCValue<ObjectiveCConvertibleAttributedStringKey, Self.Value>(_for: Self.Value): Self.ObjectiveCValue;
    export function value<ObjectiveCConvertibleAttributedStringKey, Self.Value>(_for: Self.ObjectiveCValue): Self.Value;
}