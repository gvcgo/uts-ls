export namespace HKElectrocardiogram{
    /**
     * Classifications returned by Apple Watch’s ECG algorithm.
     */
    export enum Classification{
        notSet,
        sinusRhythm,
        atrialFibrillation,
        inconclusiveLowHeartRate,
        inconclusiveHighHeartRate,
        inconclusivePoorReading,
        inconclusiveOther,
        unrecognized,
    }
}