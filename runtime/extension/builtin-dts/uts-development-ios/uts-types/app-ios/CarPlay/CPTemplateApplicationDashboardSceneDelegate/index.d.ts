import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * The methods for responding to the life-cycle events of your navigation app’s dashboard scene.
 */
export interface CPTemplateApplicationDashboardSceneDelegate<CPTemplateApplicationDashboardSceneDelegate> extends UISceneDelegate, NSObjectProtocol{
    /**
     * Tells the delegate when CarPlay removes the dashboard scene from your navigation app.
     * @paramLabel _
     * @paramLabel didConnect
     * @paramLabel to
     */
    templateApplicationDashboardScene<CPTemplateApplicationDashboardSceneDelegate>(param1: CarPlay.CPTemplateApplicationDashboardScene, didConnect: CarPlay.CPDashboardController, to: UIKit.UIWindow): void;
    /**
     * Tells the delegate when CarPlay removes the dashboard scene from your navigation app.
     * @paramLabel _
     * @paramLabel didDisconnect
     * @paramLabel from
     */
    templateApplicationDashboardScene<CPTemplateApplicationDashboardSceneDelegate>(param1: CarPlay.CPTemplateApplicationDashboardScene, didDisconnect: CarPlay.CPDashboardController, from: UIKit.UIWindow): void;
}