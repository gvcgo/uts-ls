/**
 * An enumeration of rounding methods to use when performing time calculations.
 */
export enum CMTimeRoundingMethod{
    roundHalfAwayFromZero,
    roundTowardZero,
    roundAwayFromZero,
    quickTime,
    roundTowardPositiveInfinity,
    roundTowardNegativeInfinity,
}