import * as ObjectiveC from 'ObjectiveC';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

export class HKAttachmentStore extends ObjectiveC.NSObject{
    /**
     * @paramLabel healthStore
     */
    constructor(healthStore: HealthKit.HKHealthStore);
    /**
     * @paramLabel _
     * @paramLabel from
     * @paramLabel completion
     */
    removeAttachment(param1: HealthKit.HKAttachment, from: HealthKit.HKObject, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel from
     */
    removeAttachment(param1: HealthKit.HKAttachment, from: HealthKit.HKObject): void;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    getAttachments(_for: HealthKit.HKObject, completion: (param0: [HealthKit.HKAttachment[], Error])=> void): void;
    /**
     * @paramLabel for
     */
    attachments(_for: HealthKit.HKObject): HealthKit.HKAttachment[];
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    getData(_for: HealthKit.HKAttachment, completion: (param0: [Foundation.Data, Error])=> void): Foundation.Progress;
    /**
     * @paramLabel for
     * @paramLabel dataHandler
     */
    streamData(_for: HealthKit.HKAttachment, dataHandler: (param0: [Foundation.Data, Error, Swift.Bool])=> void): Foundation.Progress;
    constructor();
    /**
     * @paramLabel to
     * @paramLabel name
     * @paramLabel contentType
     * @paramLabel url
     * @paramLabel metadata
     * @paramLabel completion
     */
    addAttachment(to: HealthKit.HKObject, name: Swift.String, contentType: UniformTypeIdentifiers.UTType, url: Foundation.URL, metadata: , completion: (param0: [HealthKit.HKAttachment, Error])=> void): void;
    /**
     * @paramLabel to
     * @paramLabel name
     * @paramLabel contentType
     * @paramLabel url
     * @paramLabel metadata
     */
    addAttachment(to: HealthKit.HKObject, name: Swift.String, contentType: UniformTypeIdentifiers.UTType, url: Foundation.URL, metadata: ): HealthKit.HKAttachment;
    /**
     * @paramLabel for
     */
    dataReader(_for: HealthKit.HKAttachment): HealthKit.HKAttachmentDataReader;
}