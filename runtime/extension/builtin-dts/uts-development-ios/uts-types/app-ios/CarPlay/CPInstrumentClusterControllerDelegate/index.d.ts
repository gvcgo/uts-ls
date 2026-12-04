import * as CarPlay from 'CarPlay';
import * as UIKit from 'UIKit';

export interface CPInstrumentClusterControllerDelegate<CPInstrumentClusterControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    instrumentClusterControllerDidConnect<CPInstrumentClusterControllerDelegate>(param1: UIKit.UIWindow): void;
    /**
     * @paramLabel _
     */
    instrumentClusterControllerDidDisconnectWindow<CPInstrumentClusterControllerDelegate>(param1: UIKit.UIWindow): void;
    /**
     * @paramLabel in
     */
    instrumentClusterControllerDidZoom<CPInstrumentClusterControllerDelegate>(_in: CarPlay.CPInstrumentClusterController): void;
    /**
     * @paramLabel _
     */
    instrumentClusterControllerDidZoomOut<CPInstrumentClusterControllerDelegate>(param1: CarPlay.CPInstrumentClusterController): void;
    /**
     * @paramLabel _
     * @paramLabel didChangeCompassSetting
     */
    instrumentClusterController<CPInstrumentClusterControllerDelegate>(param1: CarPlay.CPInstrumentClusterController, didChangeCompassSetting: CarPlay.CPInstrumentClusterSetting): void;
    /**
     * @paramLabel _
     * @paramLabel didChangeSpeedLimitSetting
     */
    instrumentClusterController<CPInstrumentClusterControllerDelegate>(param1: CarPlay.CPInstrumentClusterController, didChangeSpeedLimitSetting: CarPlay.CPInstrumentClusterSetting): void;
}