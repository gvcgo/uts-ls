/**
 * An option that indicates the return status of an audio converter method.
 */
export enum AVAudioConverterOutputStatus{
    haveData,
    inputRanDry,
    endOfStream,
    error,
}