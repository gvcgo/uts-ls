import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';
import * as CoreAudioKit from 'CoreAudioKit';

export class CAAUFilterControl extends ObjectiveC.NSObject{
    dataSource: CoreAudioKit.CAAUViewParameterDataSource
    controlLayer: QuartzCore.CALayer
    enabled: Swift.Bool
    bypassed: Swift.Bool
    /**
     * @paramLabel color
     */
    set(color: UIKit.UIColor): void;
    /**
     * @paramLabel of
     */
    layoutSublayers(of: QuartzCore.CALayer): void;
}