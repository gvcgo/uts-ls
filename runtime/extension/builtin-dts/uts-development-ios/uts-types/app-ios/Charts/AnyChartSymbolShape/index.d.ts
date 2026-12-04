import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as Charts from 'Charts';

export class AnyChartSymbolShape{
    /**
     * @paramLabel _
     */
    constructor(param1: Charts.ChartSymbolShape);
    /**
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    perceptualUnitRect: CoreFoundation.CGRect
}