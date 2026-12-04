import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UICalendarView{
    /**
     * A view that a calendar view displays for a specific date.
     */
    export class Decoration extends ObjectiveC.NSObject{
        /**
         * Creates a default calendar view decoration with a filled circle image, using the system fill color and medium size.
         */
        constructor();
        /**
         * Creates a new calendar view decoration with a custom view, using your view provider. 
         * @paramLabel _
         */
        static customView(param1: (param0: void)=> UIKit.UIView): Decoration;
        /**
         * @paramLabel color
         * @paramLabel size
         */
        static default(color: UIKit.UIColor, size: UIKit.UICalendarView.DecorationSize): UIKit.UICalendarView.Decoration;
        /**
         * Creates a new calendar view decoration with the image, color, and size that you specify.
         * @paramLabel _
         * @paramLabel color
         * @paramLabel size
         */
        static image(param1: UIKit.UIImage, color: UIKit.UIColor, size: UIKit.UICalendarView.DecorationSize): UIKit.UICalendarView.Decoration;
    }
}