import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods you use to add custom restrictions for the Guided Access feature in iOS.
 */
export interface UIGuidedAccessRestrictionDelegate<UIGuidedAccessRestrictionDelegate> extends NSObjectProtocol{
    /**
     * An array of strings identifying custom restrictions.
     */
    guidedAccessRestrictionIdentifiers: Swift.String[]
    /**
     * Tells the delegate that the restriction associated with the identifier has changed state.
     * @paramLabel withIdentifier
     * @paramLabel didChange
     */
    guidedAccessRestriction<UIGuidedAccessRestrictionDelegate>(withIdentifier: Swift.String, didChange: UIKit.UIAccessibility.GuidedAccessRestrictionState): void;
    /**
     * Provides a succinct description of the restriction for the specified identifier.
     * @paramLabel withIdentifier
     */
    textForGuidedAccessRestriction<UIGuidedAccessRestrictionDelegate>(withIdentifier: Swift.String): Swift.String;
    /**
     * Provides more detailed information about the restriction for the specified identifier.
     * @paramLabel withIdentifier
     */
    detailTextForGuidedAccessRestriction<UIGuidedAccessRestrictionDelegate>(withIdentifier: Swift.String): Swift.String;
}