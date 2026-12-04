import * as ObjectiveC from 'ObjectiveC';
import * as CoreAudioKit from 'CoreAudioKit';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export class CAAdjustingHeaderView extends CoreAudioKit.CAAUEQHeaderView{
    clear(): void;
    /**
     * @paramLabel id
     * @paramLabel color
     */
    setColorForParameter(id: Swift.UInt32, color: UIKit.UIColor): void;
    /**
     * @paramLabel _
     */
    adjustViewIfHorizontallyCompressed(param1: CoreFoundation.CGSize): void;
}