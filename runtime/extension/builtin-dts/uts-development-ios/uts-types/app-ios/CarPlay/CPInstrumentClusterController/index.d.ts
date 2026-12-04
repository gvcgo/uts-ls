import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

export class CPInstrumentClusterController extends ObjectiveC.NSObject{
    delegate: CarPlay.CPInstrumentClusterControllerDelegate
    instrumentClusterWindow: UIKit.UIWindow
    speedLimitSetting: CarPlay.CPInstrumentClusterSetting
    compassSetting: CarPlay.CPInstrumentClusterSetting
    inactiveDescriptionVariants: Swift.String[]
    attributedInactiveDescriptionVariants: Foundation.NSAttributedString[]
}