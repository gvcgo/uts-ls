import * as Accessibility from 'Accessibility';
import * as CoreFoundation from 'CoreFoundation';

export interface AXBrailleMapRenderer<AXBrailleMapRenderer> extends NSObjectProtocol{
    accessibilityBrailleMapRenderRegion: CoreFoundation.CGRect
    accessibilityBrailleMapRenderer: (param0: (Accessibility.AXBrailleMap))=> void
}