import * as CoreAudioKit from 'CoreAudioKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

export class CAAUNBandEQHeaderView extends CoreAudioKit.CAAUEQHeaderView{
    /**
     * @paramLabel for
     * @paramLabel valueStrings
     * @paramLabel abbreviatedValueStrings
     * @paramLabel selectedIndex
     * @paramLabel target
     * @paramLabel selector
     * @paramLabel color
     */
    createTypeControl(_for: Swift.UInt32, valueStrings: Swift.String[], abbreviatedValueStrings: Swift.String[], selectedIndex: Swift.Int, target: Swift.AnyObject, selector: ObjectiveC.Selector, color: UIKit.UIColor): void;
    /**
     * @paramLabel for
     * @paramLabel selectedIndex
     * @paramLabel color
     */
    updateTypeControl(_for: Swift.UInt32, selectedIndex: Swift.Int, color: UIKit.UIColor): void;
    /**
     * @paramLabel id
     * @paramLabel name
     * @paramLabel shortName
     * @paramLabel symbolName
     * @paramLabel value
     * @paramLabel min
     * @paramLabel max
     * @paramLabel logBase
     * @paramLabel formatter
     * @paramLabel unit
     * @paramLabel additionalPad
     */
    addParameter(id: Swift.UInt32, name: Swift.String, shortName: Swift.String, symbolName: Foundation.NSAttributedString, value: Swift.Float, min: Swift.Float, max: Swift.Float, logBase: Swift.Float, formatter: Foundation.Formatter, unit: Swift.String, additionalPad: CoreGraphics.CGFloat): void;
    /**
     * @paramLabel oldParam
     * @paramLabel newParam
     * @paramLabel value
     * @paramLabel color
     */
    updateEQControl(oldParam: Swift.UInt32, newParam: Swift.UInt32, value: Swift.Float, color: UIKit.UIColor): void;
    /**
     * @paramLabel for
     * @paramLabel visible
     * @paramLabel color
     */
    setVisibility(_for: Swift.UInt32, visible: Swift.Bool, color: UIKit.UIColor): void;
    clear(): void;
    reset(): void;
    /**
     * @paramLabel _
     */
    adjustViewIfHorizontallyCompressed(param1: CoreFoundation.CGSize): void;
}