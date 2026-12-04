import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * The interface that an object implements to serve as a delegate to an interface controller.
 */
export interface CPInterfaceControllerDelegate<CPInterfaceControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the template will appear onscreen.
     * @paramLabel _
     * @paramLabel animated
     */
    templateWillAppear<CPInterfaceControllerDelegate>(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Tells the delegate that the template did appear onscreen.
     * @paramLabel _
     * @paramLabel animated
     */
    templateDidAppear<CPInterfaceControllerDelegate>(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Tells the delegate that the template will disappear from the screen.
     * @paramLabel _
     * @paramLabel animated
     */
    templateWillDisappear<CPInterfaceControllerDelegate>(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Tells the delegate that the template did disappear from the screen.
     * @paramLabel _
     * @paramLabel animated
     */
    templateDidDisappear<CPInterfaceControllerDelegate>(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
}