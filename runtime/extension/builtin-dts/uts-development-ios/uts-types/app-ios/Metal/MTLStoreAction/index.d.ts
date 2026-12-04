/**
 * Types of actions performed for an attachment at the end of a rendering pass. 
 */
export enum MTLStoreAction{
    dontCare,
    store,
    multisampleResolve,
    storeAndMultisampleResolve,
    unknown,
    customSampleDepthStore,
}