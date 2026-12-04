import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

export namespace Quadrature{
    /**
     * Constants that specify the number of points per interval for the globally adaptive integrator.
     */
    export class QAGPointsPerInterval{
        points: Swift.Int
        static fifteen: Accelerate.Quadrature.QAGPointsPerInterval
        static twentyOne: Accelerate.Quadrature.QAGPointsPerInterval
        static thirtyOne: Accelerate.Quadrature.QAGPointsPerInterval
        static fortyOne: Accelerate.Quadrature.QAGPointsPerInterval
        static fiftyOne: Accelerate.Quadrature.QAGPointsPerInterval
        static sixtyOne: Accelerate.Quadrature.QAGPointsPerInterval
    }
}