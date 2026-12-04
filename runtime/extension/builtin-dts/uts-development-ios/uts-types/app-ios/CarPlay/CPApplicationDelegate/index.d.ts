import * as CarPlay from 'CarPlay';
import * as UIKit from 'UIKit';

/**
 * The interface for handling CarPlay life-cycle events.
 */
export interface CPApplicationDelegate<CPApplicationDelegate> extends UIApplicationDelegate, NSObjectProtocol{
    /**
     * Tells the app delegate that the user selected an action from a navigation alert.
     * @paramLabel _
     * @paramLabel didConnectCarInterfaceController
     * @paramLabel to
     */
    application<CPApplicationDelegate>(param1: UIKit.UIApplication, didConnectCarInterfaceController: CarPlay.CPInterfaceController, to: CarPlay.CPWindow): void;
    /**
     * Tells the app delegate that the user selected an action from a navigation alert.
     * @paramLabel _
     * @paramLabel didDisconnectCarInterfaceController
     * @paramLabel from
     */
    application<CPApplicationDelegate>(param1: UIKit.UIApplication, didDisconnectCarInterfaceController: CarPlay.CPInterfaceController, from: CarPlay.CPWindow): void;
    /**
     * Tells the app delegate that the user selected an action from a navigation alert.
     * @paramLabel _
     * @paramLabel didSelect
     */
    application<CPApplicationDelegate>(param1: UIKit.UIApplication, didSelect: CarPlay.CPNavigationAlert): void;
    /**
     * Tells the app delegate that the user selected an action from a navigation alert.
     * @paramLabel _
     * @paramLabel didSelect
     */
    application<CPApplicationDelegate>(param1: UIKit.UIApplication, didSelect: CarPlay.CPManeuver): void;
}