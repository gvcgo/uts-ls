import * as UIKit from 'UIKit';

/**
 * The interface for providing visual styling to a spring-loaded interaction based on the interaction state.
 */
export interface UISpringLoadedInteractionEffect<UISpringLoadedInteractionEffect> extends NSObjectProtocol{
    /**
     * Called when the spring-loaded interaction state has changed.
     * @paramLabel _
     * @paramLabel didChangeWith
     */
    interaction<UISpringLoadedInteractionEffect>(param1: UIKit.UISpringLoadedInteraction, didChangeWith: UIKit.UISpringLoadedInteractionContext): void;
}