import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

export interface CPTemplateApplicationInstrumentClusterSceneDelegate<CPTemplateApplicationInstrumentClusterSceneDelegate> extends UISceneDelegate, NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didConnect
     */
    templateApplicationInstrumentClusterScene<CPTemplateApplicationInstrumentClusterSceneDelegate>(param1: CarPlay.CPTemplateApplicationInstrumentClusterScene, didConnect: CarPlay.CPInstrumentClusterController): void;
    /**
     * @paramLabel _
     * @paramLabel didDisconnectInstrumentClusterController
     */
    templateApplicationInstrumentClusterScene<CPTemplateApplicationInstrumentClusterSceneDelegate>(param1: CarPlay.CPTemplateApplicationInstrumentClusterScene, didDisconnectInstrumentClusterController: CarPlay.CPInstrumentClusterController): void;
    /**
     * @paramLabel _
     */
    contentStyleDidChange<CPTemplateApplicationInstrumentClusterSceneDelegate>(param1: UIKit.UIUserInterfaceStyle): void;
}