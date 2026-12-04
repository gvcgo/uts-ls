import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that define the focus behavior for a branch of the view hierarchy.
 */
export interface UIFocusEnvironment<UIFocusEnvironment> extends NSObjectProtocol{
    /**
     * An array of focus environments, ordered by priority, to which this environment prefers focus to be directed during a focus update.
     */
    preferredFocusEnvironments: UIKit.UIFocusEnvironment[]
    /**
     * The parent focus environment for this environment.
     */
    parentFocusEnvironment: UIKit.UIFocusEnvironment
    /**
     * The container for the child focus items in this focus environment.
     */
    focusItemContainer: UIKit.UIFocusItemContainer
    /**
     * Submits a request to the focus engine for a focus update in this environment.
     */
    setNeedsFocusUpdate<UIFocusEnvironment>(): void;
    /**
     * Tells the focus engine to force a focus update immediately.
     */
    updateFocusIfNeeded<UIFocusEnvironment>(): void;
    /**
     * Returns a Boolean value indicating whether the focus engine should allow the focus update described by the specified context to occur.
     * @paramLabel in
     */
    shouldUpdateFocus<UIFocusEnvironment>(_in: UIKit.UIFocusUpdateContext): Swift.Bool;
    /**
     * Called immediately after the system updates the focus to a new view.
     * @paramLabel in
     * @paramLabel with
     */
    didUpdateFocus<UIFocusEnvironment>(_in: UIKit.UIFocusUpdateContext, _with: UIKit.UIFocusAnimationCoordinator): void;
    /**
     * Specifies the view that should be focused if this environment is focused.
     */
    preferredFocusedView: UIKit.UIView
    /**
     * The identifier of the focus group that the environment belongs to.
     */
    focusGroupIdentifier: Swift.String
    /**
     * Returns a Boolean value that indicates whether the focus environment contains the specified environment.
     * @paramLabel _
     */
    contains<UIFocusEnvironment>(param1: UIKit.UIFocusEnvironment): Swift.Bool;
}