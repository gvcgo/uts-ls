import * as HealthKit from 'HealthKit';

export namespace HKElectrocardiogramQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing individual voltage measurements from the series.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next measurement and returns it.
             */
            next(): HealthKit.HKElectrocardiogram.VoltageMeasurement;
        }
    }
}