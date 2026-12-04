import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The interface for specifying the behavior of a spring-loaded interaction.
 */
export interface UISpringLoadedInteractionBehavior<UISpringLoadedInteractionBehavior> extends NSObjectProtocol{
    /**
     * Returns a Boolean value that determines whether spring-loaded interaction should begin or should continue for the specified context.
     * @paramLabel _
     * @paramLabel with
     */
    shouldAllow<UISpringLoadedInteractionBehavior>(param1: UIKit.UISpringLoadedInteraction, _with: UIKit.UISpringLoadedInteractionContext): Swift.Bool;
    /**
     * Tells the behavior object when the spring-loading interaction is finished, either because it was canceled or because spring loading was activated.
     * @paramLabel _
     */
    interactionDidFinish<UISpringLoadedInteractionBehavior>(param1: UIKit.UISpringLoadedInteraction): void;
}