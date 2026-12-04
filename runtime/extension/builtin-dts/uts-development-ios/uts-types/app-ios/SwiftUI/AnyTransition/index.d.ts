import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export class AnyTransition{
    /**
     * @paramLabel _
     */
    static offset(param1: CoreFoundation.CGSize): SwiftUI.AnyTransition;
    /**
     * @paramLabel x
     * @paramLabel y
     */
    static offset(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): SwiftUI.AnyTransition;
    static scale: SwiftUI.AnyTransition
    /**
     * @paramLabel scale
     * @paramLabel anchor
     */
    static scale(scale: CoreGraphics.CGFloat, anchor: SwiftUI.UnitPoint): SwiftUI.AnyTransition;
    static opacity: SwiftUI.AnyTransition
    static slide: SwiftUI.AnyTransition
    /**
     * @paramLabel with
     */
    combined(_with: SwiftUI.AnyTransition): SwiftUI.AnyTransition;
    /**
     * @paramLabel active
     * @paramLabel identity
     */
    static modifier<E>(active: E, identity: E): SwiftUI.AnyTransition;
    /**
     * @paramLabel _
     */
    animation(param1: SwiftUI.Animation): SwiftUI.AnyTransition;
    static identity: SwiftUI.AnyTransition
    /**
     * @paramLabel edge
     */
    static move(edge: SwiftUI.Edge): SwiftUI.AnyTransition;
    /**
     * @paramLabel from
     */
    static push(from: SwiftUI.Edge): SwiftUI.AnyTransition;
    /**
     * @paramLabel insertion
     * @paramLabel removal
     */
    static asymmetric(insertion: SwiftUI.AnyTransition, removal: SwiftUI.AnyTransition): SwiftUI.AnyTransition;
}