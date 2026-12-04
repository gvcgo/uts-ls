import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

export class CPTemplateApplicationInstrumentClusterScene extends UIKit.UIScene{
    delegate: CarPlay.CPTemplateApplicationInstrumentClusterSceneDelegate
    instrumentClusterController: CarPlay.CPInstrumentClusterController
    contentStyle: UIKit.UIUserInterfaceStyle
    /**
     * @paramLabel session
     * @paramLabel connectionOptions
     */
    constructor(session: UIKit.UISceneSession, connectionOptions: UIKit.UIScene.ConnectionOptions);
}