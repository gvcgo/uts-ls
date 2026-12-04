import * as CoreLocation from 'CoreLocation';

export namespace HKWorkoutRouteQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing individual locations from the workout route.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next location and returns it.
             */
            next(): CoreLocation.CLLocation;
        }
    }
}