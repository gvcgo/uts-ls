import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class CAAUEQHeaderView extends UIKit.UIView{
    didMoveToSuperview(): void;
    removeFromSuperview(): void;
    tintColorDidChange(): void;
    /**
     * @paramLabel _
     */
    textFieldEditingDidChange(param1: UIKit.UITextField): void;
    /**
     * @paramLabel _
     */
    textFieldDidBeginEditing(param1: UIKit.UITextField): void;
    /**
     * @paramLabel _
     * @paramLabel reason
     */
    textFieldDidEndEditing(param1: UIKit.UITextField, reason: UIKit.UITextField.DidEndEditingReason): void;
    /**
     * @paramLabel _
     */
    textFieldShouldReturn(param1: UIKit.UITextField): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel shouldChangeCharactersIn
     * @paramLabel replacementString
     */
    textField(param1: UIKit.UITextField, shouldChangeCharactersIn: Foundation._NSRange, replacementString: Swift.String): Swift.Bool;
    /**
     * @paramLabel id
     * @paramLabel name
     * @paramLabel shortName
     * @paramLabel value
     * @paramLabel min
     * @paramLabel max
     * @paramLabel logBase
     * @paramLabel formatter
     * @paramLabel unit
     * @paramLabel additionalPad
     */
    addParameter(id: Swift.UInt32, name: Swift.String, shortName: Swift.String, value: Swift.Float, min: Swift.Float, max: Swift.Float, logBase: Swift.Float, formatter: Foundation.Formatter, unit: Swift.String, additionalPad: CoreGraphics.CGFloat): void;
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
     * @paramLabel _
     * @paramLabel abbreviated
     */
    setTitle(param1: Swift.String, abbreviated: Swift.String): void;
    /**
     * @paramLabel id
     * @paramLabel color
     */
    setColorForParameter(id: Swift.UInt32, color: UIKit.UIColor): void;
    /**
     * @paramLabel id
     * @paramLabel value
     */
    setParameter(id: Swift.UInt32, value: Swift.Float): void;
    /**
     * @paramLabel id
     */
    beginGesture(id: Swift.UInt32): void;
    /**
     * @paramLabel id
     */
    endGesture(id: Swift.UInt32): void;
    /**
     * @paramLabel notification
     */
    beginTouch(notification: Foundation.Notification): void;
    /**
     * @paramLabel notification
     */
    endTouch(notification: Foundation.Notification): void;
    /**
     * @paramLabel id
     */
    startEditing(id: Swift.UInt32): void;
    /**
     * @paramLabel id
     */
    endEditing(id: Swift.UInt32): void;
    /**
     * @paramLabel with
     */
    setConstraints(_with: Swift.String): void;
    /**
     * @paramLabel _
     */
    adjustViewIfHorizontallyCompressed(param1: CoreFoundation.CGSize): void;
    static requiresConstraintBasedLayout: Swift.Bool
}