import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The interface an object implements to provide information about a spring-loaded interaction.
 */
export interface UISpringLoadedInteractionContext<UISpringLoadedInteractionContext> extends NSObjectProtocol{
    /**
     * The current view style for the spring-loaded interaction.
     */
    state: UIKit.UISpringLoadedInteractionEffectState
    /**
     * The view to which the current spring-loaded interaction view style is applied.
     */
    targetView: UIKit.UIView
    /**
     * The specific subview, or associated model object, of the target view to use for the spring-loaded interaction.
     */
    targetItem: any
    /**
     * Returns the location of the drag activity within the specified view.
     * @paramLabel in
     */
    location<UISpringLoadedInteractionContext>(_in: UIKit.UIView): CoreFoundation.CGPoint;
}