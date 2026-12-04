export namespace CMWaterSubmersionMeasurement{
    export enum DepthState{
        unknown,
        notSubmerged,
        submergedShallow,
        submergedDeep,
        approachingMaxDepth,
        pastMaxDepth,
        sensorDepthError,
    }
}