import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A value for describing dependencies between a media sample and other media samples in the same sample sequence.
 */
export class AVSampleCursorDependencyInfo{
    /**
     * Creates a sample cursor dependency information structure with sample information.
     */
    constructor();
    /**
     * Creates a sample cursor dependency information structure with sample information.
     * @paramLabel sampleIndicatesWhetherItHasDependentSamples
     * @paramLabel sampleHasDependentSamples
     * @paramLabel sampleIndicatesWhetherItDependsOnOthers
     * @paramLabel sampleDependsOnOthers
     * @paramLabel sampleIndicatesWhetherItHasRedundantCoding
     * @paramLabel sampleHasRedundantCoding
     */
    constructor(sampleIndicatesWhetherItHasDependentSamples: ObjectiveC.ObjCBool, sampleHasDependentSamples: ObjectiveC.ObjCBool, sampleIndicatesWhetherItDependsOnOthers: ObjectiveC.ObjCBool, sampleDependsOnOthers: ObjectiveC.ObjCBool, sampleIndicatesWhetherItHasRedundantCoding: ObjectiveC.ObjCBool, sampleHasRedundantCoding: ObjectiveC.ObjCBool);
}