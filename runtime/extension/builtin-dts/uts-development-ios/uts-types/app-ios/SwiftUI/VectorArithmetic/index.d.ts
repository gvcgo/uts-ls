import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export interface VectorArithmetic<VectorArithmetic> extends AdditiveArithmetic, Equatable{
    /**
     * @paramLabel by
     */
    scale<VectorArithmetic>(by: Swift.Double): void;
    magnitudeSquared: Swift.Double
}