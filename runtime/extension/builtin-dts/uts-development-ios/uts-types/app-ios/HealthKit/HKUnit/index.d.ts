import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A class for managing the units of measure within HealthKit.
 */
export class HKUnit extends ObjectiveC.NSObject{
    /**
     * A string representation of the unit object.
     */
    unitString: Swift.String
    /**
     * Converts a mass formatter enumeration value into a corresponding HealthKit unit object.
     * @paramLabel from
     */
    constructor(from: Swift.String);
    /**
     * Converts a mass formatter enumeration value into a corresponding HealthKit unit object.
     * @paramLabel from
     */
    constructor(from: Foundation.MassFormatter.Unit);
    /**
     * Converts a HealthKit unit object into a corresponding mass formatter enumeration value.
     * @paramLabel from
     */
    static massFormatterUnit(from: HealthKit.HKUnit): Foundation.MassFormatter.Unit;
    /**
     * Converts a mass formatter enumeration value into a corresponding HealthKit unit object.
     * @paramLabel from
     */
    constructor(from: Foundation.LengthFormatter.Unit);
    /**
     * Converts a HealthKit unit object into a corresponding length formatter enumeration value.
     * @paramLabel from
     */
    static lengthFormatterUnit(from: HealthKit.HKUnit): Foundation.LengthFormatter.Unit;
    /**
     * Converts a mass formatter enumeration value into a corresponding HealthKit unit object.
     * @paramLabel from
     */
    constructor(from: Foundation.EnergyFormatter.Unit);
    /**
     * Converts a HealthKit unit object into a corresponding energy formatter enumeration value.
     * @paramLabel from
     */
    static energyFormatterUnit(from: HealthKit.HKUnit): Foundation.EnergyFormatter.Unit;
    /**
     * Returns a Boolean value indicating whether the unit is null.
     */
    isNull(): Swift.Bool;
    /**
     * Returns a HealthKit unit for measuring mass, using gram units with the provided prefix.
     * @paramLabel with
     */
    static gramUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in grams.
     */
    static gram(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in ounces.
     */
    static ounce(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in pounds.
     */
    static pound(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in stones.
     */
    static stone(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in moles, with the given prefix and molar mass.
     * @paramLabel with
     * @paramLabel molarMass
     */
    static moleUnit(_with: HealthKit.HKMetricPrefix, molarMass: Swift.Double): HKUnit;
    /**
     * Returns a HealthKit unit for measuring mass in moles, with the given prefix and molar mass.
     * @paramLabel withMolarMass
     */
    static moleUnit(withMolarMass: Swift.Double): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length, using meter units with the provided prefix.
     * @paramLabel with
     */
    static meterUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length in meters.
     */
    static meter(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length in inches.
     */
    static inch(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length in feet.
     */
    static foot(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length in yards.
     */
    static yard(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring length in miles.
     */
    static mile(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume, using liter units with the provided prefix.
     * @paramLabel with
     */
    static literUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in liters.
     */
    static liter(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in US fluid ounces.
     */
    static fluidOunceUS(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in imperial fluid ounces.
     */
    static fluidOunceImperial(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in US pints.
     */
    static pintUS(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in imperial pints.
     */
    static pintImperial(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in US cups.
     */
    static cupUS(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring volume in imperial cups.
     */
    static cupImperial(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure, using pascal units with the provided prefix.
     * @paramLabel with
     */
    static pascalUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure in pascals.
     */
    static pascal(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure in millimeters of mercury.
     */
    static millimeterOfMercury(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure in centimeters of water.
     */
    static centimeterOfWater(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure in atmospheres.
     */
    static atmosphere(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the difference between the local pressure and the ambient atmospheric pressure caused by sound.
     */
    static decibelAWeightedSoundPressureLevel(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring pressure in inches of mercury.
     */
    static inchesOfMercury(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring time, using second units with the provided prefix.
     * @paramLabel with
     */
    static secondUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring time in seconds.
     */
    static second(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring time in minutes.
     */
    static minute(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring time in hours.
     */
    static hour(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring time in days.
     */
    static day(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy, using joule units with the provided prefix.
     * @paramLabel with
     */
    static jouleUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy in joules.
     */
    static joule(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy in kilocalories.
     */
    static kilocalorie(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy in small calories (cal).
     */
    static smallCalorie(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy in large calories (Cal).
     */
    static largeCalorie(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring energy in calories.
     */
    static calorie(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring temperature in degrees Celsius.
     */
    static degreeCelsius(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring temperature in degrees Fahrenheit.
     */
    static degreeFahrenheit(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring temperature in kelvins.
     */
    static kelvin(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring electrical conductance, using siemen units with the provided prefix.
     * @paramLabel with
     */
    static siemenUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring electrical conductance in siemens.
     */
    static siemen(): HKUnit;
    /**
     * Returns a HealthKit unit that measures the amount of a biologically active substance in international units (IU).
     */
    static internationalUnit(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring counts.
     */
    static count(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring percentages.
     */
    static percent(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the intensity of a sound.
     */
    static decibelHearingLevel(): HKUnit;
    /**
     * Creates a complex unit by multiplying the receiving unit with another unit.
     * @paramLabel by
     */
    unitMultiplied(by: HealthKit.HKUnit): HealthKit.HKUnit;
    /**
     * Creates a complex unit by dividing the receiving unit by another unit.
     * @paramLabel by
     */
    unitDivided(by: HealthKit.HKUnit): HealthKit.HKUnit;
    /**
     * Creates a complex unit by raising the unit to the given power.
     * @paramLabel toPower
     */
    unitRaised(toPower: Swift.Int): HealthKit.HKUnit;
    /**
     * Returns a complex unit representing the unit’s reciprocal.
     */
    reciprocal(): HealthKit.HKUnit;
    /**
     * Returns a HealthKit unit for measuring frequency in hertz with the provided prefix.
     * @paramLabel with
     */
    static hertzUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring frequency in hertz.
     */
    static hertz(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the electrical potential difference in volts with the provided prefix.
     * @paramLabel with
     */
    static voltUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the difference in electrical potential using volts.
     */
    static volt(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring power, using watt units with the provided prefix.
     * @paramLabel with
     */
    static wattUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring power in watts.
     */
    static watt(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the optical power of a lens using diopter units.
     */
    static diopter(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring the prismatic deviation of a lens using prism diopter units.
     */
    static prismDiopter(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring angles, using radian units with the provided prefix.
     * @paramLabel with
     */
    static radianAngleUnit(_with: HealthKit.HKMetricPrefix): HKUnit;
    /**
     * Returns a HealthKit unit for measuring angles using radians.
     */
    static radianAngle(): HKUnit;
    /**
     * Returns a HealthKit unit for measuring angles using degrees.
     */
    static degreeAngle(): HKUnit;
}