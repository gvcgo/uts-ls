import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as IntentsUI from 'IntentsUI';
import * as Intents from 'Intents';

export interface INUIHostedViewControlling<INUIHostedViewControlling> extends NSObjectProtocol{
    /**
     * @paramLabel with
     * @paramLabel context
     * @paramLabel completion
     */
    configure<INUIHostedViewControlling>(_with: Intents.INInteraction, context: IntentsUI.INUIHostedViewContext, completion: (param0: (CoreFoundation.CGSize))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel context
     */
    configure<INUIHostedViewControlling>(_with: Intents.INInteraction, context: IntentsUI.INUIHostedViewContext): CoreFoundation.CGSize;
    /**
     * @paramLabel for
     * @paramLabel of
     * @paramLabel interactiveBehavior
     * @paramLabel context
     * @paramLabel completion
     */
    configureView<INUIHostedViewControlling>(_for: Swift.Set<Intents.INParameter>, of: Intents.INInteraction, interactiveBehavior: IntentsUI.INUIInteractiveBehavior, context: IntentsUI.INUIHostedViewContext, completion: (param0: [Swift.Bool, Swift.Set<Intents.INParameter>, CoreFoundation.CGSize])=> void): void;
    /**
     * @paramLabel for
     * @paramLabel of
     * @paramLabel interactiveBehavior
     * @paramLabel context
     */
    configureView<INUIHostedViewControlling>(_for: Swift.Set<Intents.INParameter>, of: Intents.INInteraction, interactiveBehavior: IntentsUI.INUIInteractiveBehavior, context: IntentsUI.INUIHostedViewContext): [Swift.Bool, Swift.Set<Intents.INParameter>, CoreFoundation.CGSize];
}