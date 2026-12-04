import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export interface GeometryEffect<GeometryEffect> extends ViewModifier, Animatable{
    /**
     * @paramLabel size
     */
    effectValue<GeometryEffect>(size: CoreFoundation.CGSize): SwiftUI.ProjectionTransform;
    ignoredByLayout<GeometryEffect>(): SwiftUI._IgnoredByLayoutEffect<GeometryEffect>;
}