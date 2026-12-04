/**
 * Status codes that return from the render call to the engine operating in manual rendering mode.
 */
export enum AVAudioEngineManualRenderingStatus{
    error,
    success,
    insufficientDataFromInputNode,
    cannotDoInCurrentContext,
}