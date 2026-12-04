import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export class HKAttachmentDataReader{
    attachment: HealthKit.HKAttachment
    progress: Foundation.Progress
    data: Foundation.Data
    bytes: HealthKit.HKAttachment.AsyncBytes
}