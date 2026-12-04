import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * Identifiers for creating category types.
 */
export class HKCategoryTypeIdentifier{
    /**
     * Returns a newly initialized category type identifier using the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A category sample type for sleep analysis information.
     */
    static sleepAnalysis: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that counts the number of hours in the day during which the user has stood and moved for at least one minute per hour.
     */
    static appleStandHour: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records the quality of the user’s cervical mucus.
     */
    static cervicalMucusQuality: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records the result of an ovulation home test.
     */
    static ovulationTestResult: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that represents the results from a home pregnancy test.
     */
    static pregnancyTestResult: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that represents the results from a home progesterone test.
     */
    static progesteroneTestResult: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records menstrual cycles.
     */
    static menstrualFlow: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records spotting outside the normal menstruation period.
     */
    static intermenstrualBleeding: HealthKit.HKCategoryTypeIdentifier
    static persistentIntermenstrualBleeding: HealthKit.HKCategoryTypeIdentifier
    static prolongedMenstrualPeriods: HealthKit.HKCategoryTypeIdentifier
    static irregularMenstrualCycles: HealthKit.HKCategoryTypeIdentifier
    static infrequentMenstrualCycles: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records sexual activity.
     */
    static sexualActivity: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for recording a mindful session.
     */
    static mindfulSession: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for high heart rate events.
     */
    static highHeartRateEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for low heart rate events.
     */
    static lowHeartRateEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for irregular heart rhythm events.
     */
    static irregularHeartRhythmEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for audio exposure events.
     */
    static audioExposureEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for toothbrushing events.
     */
    static toothbrushingEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records pregnancy.
     */
    static pregnancy: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records lactation.
     */
    static lactation: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records the use of contraceptives.
     */
    static contraceptive: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records exposure to potentially damaging sounds from the environment.
     */
    static environmentalAudioExposureEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records exposure to potentially damaging sounds from headphones.
     */
    static headphoneAudioExposureEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type for handwashing events.
     */
    static handwashingEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * An event that indicates the user’s VO2 max values consistently fall below a particular aerobic fitness threshold.
     */
    static lowCardioFitnessEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category sample type that records an incident where the user showed a reduced score for their gait’s steadiness.
     */
    static appleWalkingSteadinessEvent: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records abdominal cramps as a symptom.
     */
    static abdominalCramps: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records acne as a symptom.
     */
    static acne: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records changes in appetite as a symptom.
     */
    static appetiteChanges: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records bladder incontinence as a symptom.
     */
    static bladderIncontinence: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records bloating as a symptom.
     */
    static bloating: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records breast pain as a symptom.
     */
    static breastPain: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records chest tightness or pain as a symptom.
     */
    static chestTightnessOrPain: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records chills as a symptom.
     */
    static chills: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records constipation as a symptom.
     */
    static constipation: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records coughing as a symptom.
     */
    static coughing: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records diarrhea as a symptom.
     */
    static diarrhea: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records dizziness as a symptom.
     */
    static dizziness: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records dry skin as a symptom.
     */
    static drySkin: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records fainting as a symptom.
     */
    static fainting: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records fatigue as a symptom.
     */
    static fatigue: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records fever as a symptom.
     */
    static fever: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records body ache as a symptom.
     */
    static generalizedBodyAche: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records hair loss as a symptom.
     */
    static hairLoss: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records headache as a symptom.
     */
    static headache: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records heartburn as a symptom.
     */
    static heartburn: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records hot flashes as a symptom.
     */
    static hotFlashes: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records loss of smell as a symptom.
     */
    static lossOfSmell: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records loss of taste as a symptom.
     */
    static lossOfTaste: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records lower back pain as a symptom.
     */
    static lowerBackPain: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records memory lapse as a symptom.
     */
    static memoryLapse: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records mood changes as a symptom.
     */
    static moodChanges: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records nausea as a symptom.
     */
    static nausea: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records night sweats as a symptom.
     */
    static nightSweats: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records pelvic pain as a symptom.
     */
    static pelvicPain: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records a rapid, pounding, or fluttering heartbeat as a symptom.
     */
    static rapidPoundingOrFlutteringHeartbeat: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records runny nose as a symptom.
     */
    static runnyNose: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records shortness of breath as a symptom.
     */
    static shortnessOfBreath: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records sinus congestion as a symptom.
     */
    static sinusCongestion: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records skipped heartbeat as a symptom.
     */
    static skippedHeartbeat: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records sleep changes as a symptom.
     */
    static sleepChanges: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records sore throat as a symptom.
     */
    static soreThroat: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records vaginal dryness as a symptom.
     */
    static vaginalDryness: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records vomiting as a symptom.
     */
    static vomiting: HealthKit.HKCategoryTypeIdentifier
    /**
     * A category type that records wheezing as a symptom.
     */
    static wheezing: HealthKit.HKCategoryTypeIdentifier
}