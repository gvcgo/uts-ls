import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

export namespace UIWindowScene{
    /**
     * An interaction that facilitates activating a window scene when a user pinches out on the interaction’s view.
     */
    export class ActivationInteraction extends ObjectiveC.NSObject{
        /**
         * Creates an activation interaction.
         * @paramLabel _
         * @paramLabel errorHandler
         */
        constructor(param1: (param0: [UIKit.UIWindowScene.ActivationInteraction, CoreFoundation.CGPoint])=> UIKit.UIWindowScene.ActivationConfiguration, errorHandler: (param0: (Error))=> void);
    }
}