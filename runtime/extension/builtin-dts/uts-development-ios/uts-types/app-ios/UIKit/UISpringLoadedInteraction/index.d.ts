import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An interaction object for configuring and controlling spring-loaded, user-driven navigation during a drag activity.
 */
export class UISpringLoadedInteraction extends ObjectiveC.NSObject{
    /**
     * Initializes a new spring-loaded interaction with a specified activation handler block, employing the default behavior and visual effect.
     * @paramLabel interactionBehavior
     * @paramLabel interactionEffect
     * @paramLabel activationHandler
     */
    constructor(interactionBehavior: UIKit.UISpringLoadedInteractionBehavior, interactionEffect: UIKit.UISpringLoadedInteractionEffect, activationHandler: (param0: [UIKit.UISpringLoadedInteraction, UIKit.UISpringLoadedInteractionContext])=> void);
    /**
     * Initializes a new spring-loaded interaction with a specified activation handler block, employing the default behavior and visual effect.
     * @paramLabel activationHandler
     */
    constructor(activationHandler: (param0: [UIKit.UISpringLoadedInteraction, UIKit.UISpringLoadedInteractionContext])=> void);
    /**
     * The behavior for the spring-loaded interaction.
     */
    interactionBehavior: UIKit.UISpringLoadedInteractionBehavior
    /**
     * The visual effect for the spring-loaded interaction.
     */
    interactionEffect: UIKit.UISpringLoadedInteractionEffect
}