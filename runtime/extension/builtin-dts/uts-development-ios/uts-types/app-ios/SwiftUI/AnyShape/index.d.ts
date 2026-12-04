import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export class AnyShape{
    /**
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * @paramLabel _
     */
    sizeThatFits(param1: SwiftUI.ProposedViewSize): CoreFoundation.CGSize;
    animatableData: SwiftUI._AnyAnimatableData
}