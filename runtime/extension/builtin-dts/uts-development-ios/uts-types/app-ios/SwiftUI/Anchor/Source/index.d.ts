import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export namespace Anchor{
    export class Source<Value>{
        /**
         * @paramLabel _
         */
        static rect<Value = CoreFoundation.CGRect>(param1: CoreFoundation.CGRect): SwiftUI.Anchor;
        static bounds: SwiftUI.Anchor
        /**
         * @paramLabel _
         */
        static point<Value = CoreFoundation.CGPoint>(param1: CoreFoundation.CGPoint): SwiftUI.Anchor;
        /**
         * @paramLabel _
         */
        static unitPoint<Value = CoreFoundation.CGPoint>(param1: SwiftUI.UnitPoint): SwiftUI.Anchor;
        static topLeading: SwiftUI.Anchor
        static top: SwiftUI.Anchor
        static topTrailing: SwiftUI.Anchor
        static leading: SwiftUI.Anchor
        static center: SwiftUI.Anchor
        static trailing: SwiftUI.Anchor
        static bottomLeading: SwiftUI.Anchor
        static bottom: SwiftUI.Anchor
        static bottomTrailing: SwiftUI.Anchor
        /**
         * @paramLabel _
         */
        constructor<Value = [T], T>(param1: SwiftUI.Anchor[]);
        /**
         * @paramLabel _
         */
        constructor<Value = T?, T>(param1: SwiftUI.Anchor);
    }
}