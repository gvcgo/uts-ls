import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';

export namespace DragGesture{
    export class Value{
        time: Foundation.Date
        location: CoreFoundation.CGPoint
        startLocation: CoreFoundation.CGPoint
        translation: CoreFoundation.CGSize
        predictedEndLocation: CoreFoundation.CGPoint
        predictedEndTranslation: CoreFoundation.CGSize
    }
}