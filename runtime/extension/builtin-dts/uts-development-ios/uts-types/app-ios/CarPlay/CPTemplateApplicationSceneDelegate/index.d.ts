import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * The methods for responding to the life cycle events of your app’s scene.
 */
export interface CPTemplateApplicationSceneDelegate<CPTemplateApplicationSceneDelegate> extends UISceneDelegate, NSObjectProtocol{
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didConnect
     * @paramLabel to
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didConnect: CarPlay.CPInterfaceController, to: CarPlay.CPWindow): void;
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didConnect
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didConnect: CarPlay.CPInterfaceController): void;
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didDisconnect
     * @paramLabel from
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didDisconnect: CarPlay.CPInterfaceController, from: CarPlay.CPWindow): void;
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didDisconnectInterfaceController
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didDisconnectInterfaceController: CarPlay.CPInterfaceController): void;
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didSelect
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didSelect: CarPlay.CPNavigationAlert): void;
    /**
     * Tells the delegate when the user selects a maneuver while the app is in the background.
     * @paramLabel _
     * @paramLabel didSelect
     */
    templateApplicationScene<CPTemplateApplicationSceneDelegate>(param1: CarPlay.CPTemplateApplicationScene, didSelect: CarPlay.CPManeuver): void;
    /**
     * @paramLabel _
     */
    contentStyleDidChange<CPTemplateApplicationSceneDelegate>(param1: UIKit.UIUserInterfaceStyle): void;
}