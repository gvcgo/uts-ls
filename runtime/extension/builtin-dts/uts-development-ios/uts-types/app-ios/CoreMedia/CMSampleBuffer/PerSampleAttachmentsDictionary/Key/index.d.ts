import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMSampleBuffer{
    export namespace PerSampleAttachmentsDictionary{
        export class Key{
            rawValue: CoreFoundation.CFString
            /**
             * @paramLabel rawValue
             */
            constructor(rawValue: CoreFoundation.CFString);
            static notSync: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static partialSync: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static hasRedundantCoding: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static isDependedOnByOthers: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static dependsOnOthers: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static earlierDisplayTimesAllowed: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static displayImmediately: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static doNotDisplay: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static hevcTemporalLevelInfo: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static hevcTemporalSubLayerAccess: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static hevcStepwiseTemporalSubLayerAccess: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static hevcSyncSampleNALUnitType: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
            static audioIndependentSampleDecoderRefreshCount: CoreMedia.CMSampleBuffer.PerSampleAttachmentsDictionary.Key
        }
    }
}