import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods implemented by the delegate of a gesture recognizer to fine-tune an app’s gesture-recognition behavior.
 */
export interface UIGestureRecognizerDelegate<UIGestureRecognizerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate if a gesture recognizer should begin interpreting touches.
     * @paramLabel _
     */
    gestureRecognizerShouldBegin<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldRecognizeSimultaneouslyWith
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldRecognizeSimultaneouslyWith: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldRequireFailureOf
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldRequireFailureOf: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldBeRequiredToFailBy
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldBeRequiredToFailBy: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldReceive
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldReceive: UIKit.UITouch): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldReceive
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldReceive: UIKit.UIPress): Swift.Bool;
    /**
     * Asks the delegate if a gesture recognizer should be required to fail by another gesture recognizer.
     * @paramLabel _
     * @paramLabel shouldReceive
     */
    gestureRecognizer<UIGestureRecognizerDelegate>(param1: UIKit.UIGestureRecognizer, shouldReceive: UIKit.UIEvent): Swift.Bool;
}