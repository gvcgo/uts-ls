import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The identifiers that create quantity type objects. 
 */
export class HKQuantityTypeIdentifier{
    /**
     * Returns a newly initialized quantity type identifier using the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A quantity sample type that measures the user’s body mass index.
     */
    static bodyMassIndex: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s body fat percentage.
     */
    static bodyFatPercentage: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s height.
     */
    static height: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s weight.
     */
    static bodyMass: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s lean body mass.
     */
    static leanBodyMass: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s waist circumference.
     */
    static waistCircumference: HealthKit.HKQuantityTypeIdentifier
    static appleSleepingWristTemperature: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of steps the user has taken.
     */
    static stepCount: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance the user has moved by walking or running.
     */
    static distanceWalkingRunning: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance the user has moved by cycling.
     */
    static distanceCycling: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance the user has moved using a wheelchair.
     */
    static distanceWheelchair: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the resting energy burned by the user.
     */
    static basalEnergyBurned: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of active energy the user has burned.
     */
    static activeEnergyBurned: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number flights of stairs that the user has climbed.
     */
    static flightsClimbed: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of NikeFuel points the user has earned.
     */
    static nikeFuel: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of time the user spent exercising.
     */
    static appleExerciseTime: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of pushes that the user has performed while using a wheelchair.
     */
    static pushCount: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance the user has moved while swimming.
     */
    static distanceSwimming: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of strokes performed while swimming.
     */
    static swimmingStrokeCount: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample that measures the maximal oxygen consumption during exercise.
     */
    static vo2Max: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance the user has traveled while skiing or snowboarding.
     */
    static distanceDownhillSnowSports: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of time the user has spent standing.
     */
    static appleStandTime: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s average speed when walking steadily over flat ground.
     */
    static walkingSpeed: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the percentage of time when both of the user’s feet touch the ground while walking steadily over flat ground.
     */
    static walkingDoubleSupportPercentage: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the percentage of steps in which one foot moves at a different speed than the other when walking on flat ground.
     */
    static walkingAsymmetryPercentage: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the average length of the user’s step when walking steadily over flat ground.
     */
    static walkingStepLength: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that stores the distance a user can walk during a six-minute walk test.
     */
    static sixMinuteWalkTestDistance: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type measuring the user’s speed while climbing a flight of stairs.
     */
    static stairAscentSpeed: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type measuring the user’s speed while descending a flight of stairs.
     */
    static stairDescentSpeed: HealthKit.HKQuantityTypeIdentifier
    static appleMoveTime: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the steadiness of the user’s gait.
     */
    static appleWalkingSteadiness: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the distance covered by a single step while running.
     */
    static runningStrideLength: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type measuring pelvis vertical range of motion during a single running stride.
     */
    static runningVerticalOscillation: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of time the runner’s foot is in contact with the ground while running.
     */
    static runningGroundContactTime: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the rate of work required for the runner to maintain their speed.
     */
    static runningPower: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the runner’s speed.
     */
    static runningSpeed: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s heart rate.
     */
    static heartRate: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s body temperature.
     */
    static bodyTemperature: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that records the user’s basal body temperature.
     */
    static basalBodyTemperature: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s systolic blood pressure.
     */
    static bloodPressureSystolic: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s diastolic blood pressure.
     */
    static bloodPressureDiastolic: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s respiratory rate.
     */
    static respiratoryRate: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s resting heart rate.
     */
    static restingHeartRate: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s heart rate while walking. 
     */
    static walkingHeartRateAverage: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the standard deviation of heartbeat intervals. 
     */
    static heartRateVariabilitySDNN: HealthKit.HKQuantityTypeIdentifier
    static heartRateRecoveryOneMinute: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s oxygen saturation.
     */
    static oxygenSaturation: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s peripheral perfusion index.
     */
    static peripheralPerfusionIndex: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s blood glucose level.
     */
    static bloodGlucose: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of times the user fell.
     */
    static numberOfTimesFallen: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures electrodermal activity.
     */
    static electrodermalActivity: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of puffs the user takes from their inhaler.
     */
    static inhalerUsage: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample that measures the amount of insulin delivered.
     */
    static insulinDelivery: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s blood alcohol content.
     */
    static bloodAlcoholContent: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of air that can be forcibly exhaled from the lungs after taking the deepest breath possible.
     */
    static forcedVitalCapacity: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of air that can be forcibly exhaled from the lungs during the first second of a forced exhalation.
     */
    static forcedExpiratoryVolume1: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s maximum flow rate generated during a forceful exhalation.
     */
    static peakExpiratoryFlowRate: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures audio exposure to sounds in the environment.
     */
    static environmentalAudioExposure: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures audio exposure from headphones.
     */
    static headphoneAudioExposure: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the number of standard alcoholic drinks that the user has consumed.
     */
    static numberOfAlcoholicBeverages: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the total amount of fat consumed.
     */
    static dietaryFatTotal: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of polyunsaturated fat consumed.
     */
    static dietaryFatPolyunsaturated: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of monounsaturated fat consumed.
     */
    static dietaryFatMonounsaturated: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of saturated fat consumed.
     */
    static dietaryFatSaturated: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of cholesterol consumed.
     */
    static dietaryCholesterol: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of sodium consumed.
     */
    static dietarySodium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of carbohydrates consumed.
     */
    static dietaryCarbohydrates: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of fiber consumed.
     */
    static dietaryFiber: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of sugar consumed.
     */
    static dietarySugar: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of energy consumed.
     */
    static dietaryEnergyConsumed: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of protein consumed.
     */
    static dietaryProtein: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of vitamin A consumed.
     */
    static dietaryVitaminA: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of pyridoxine (vitamin B6) consumed.
     */
    static dietaryVitaminB6: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of cyanocobalamin (vitamin B12) consumed.
     */
    static dietaryVitaminB12: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of vitamin C consumed.
     */
    static dietaryVitaminC: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of vitamin D consumed.
     */
    static dietaryVitaminD: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of vitamin E consumed.
     */
    static dietaryVitaminE: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of vitamin K consumed.
     */
    static dietaryVitaminK: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of calcium consumed.
     */
    static dietaryCalcium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of iron consumed.
     */
    static dietaryIron: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of thiamin (vitamin B1) consumed.
     */
    static dietaryThiamin: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of riboflavin (vitamin B2) consumed.
     */
    static dietaryRiboflavin: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of niacin (vitamin B3) consumed.
     */
    static dietaryNiacin: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of folate (folic acid) consumed.
     */
    static dietaryFolate: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of biotin (vitamin B7) consumed.
     */
    static dietaryBiotin: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of pantothenic acid (vitamin B5) consumed.
     */
    static dietaryPantothenicAcid: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of phosphorus consumed.
     */
    static dietaryPhosphorus: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of iodine consumed.
     */
    static dietaryIodine: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of magnesium consumed.
     */
    static dietaryMagnesium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of zinc consumed.
     */
    static dietaryZinc: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of selenium consumed.
     */
    static dietarySelenium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of copper consumed.
     */
    static dietaryCopper: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of manganese consumed.
     */
    static dietaryManganese: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of chromium consumed.
     */
    static dietaryChromium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of molybdenum consumed.
     */
    static dietaryMolybdenum: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of chloride consumed.
     */
    static dietaryChloride: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of potassium consumed.
     */
    static dietaryPotassium: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of caffeine consumed.
     */
    static dietaryCaffeine: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the amount of water consumed.
     */
    static dietaryWater: HealthKit.HKQuantityTypeIdentifier
    /**
     * A quantity sample type that measures the user’s exposure to UV radiation.
     */
    static uvExposure: HealthKit.HKQuantityTypeIdentifier
    static atrialFibrillationBurden: HealthKit.HKQuantityTypeIdentifier
    static underwaterDepth: HealthKit.HKQuantityTypeIdentifier
    static waterTemperature: HealthKit.HKQuantityTypeIdentifier
}