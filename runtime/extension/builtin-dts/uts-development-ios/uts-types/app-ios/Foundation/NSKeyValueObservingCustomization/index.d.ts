import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface NSKeyValueObservingCustomization<NSKeyValueObservingCustomization> extends NSObjectProtocol{
    /**
     * @paramLabel for
     */
    /**
     * @paramLabel for
     */
}

export namespace NSKeyValueObservingCustomization{
    export function keyPathsAffectingValue<NSKeyValueObservingCustomization>(_for: Swift.AnyKeyPath): Swift.Set<Swift.AnyKeyPath>;
    export function automaticallyNotifiesObservers<NSKeyValueObservingCustomization>(_for: Swift.AnyKeyPath): Swift.Bool;
}