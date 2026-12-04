/**
 * An option that indicates the status of an audio converter input block.
 */
export enum AVAudioConverterInputStatus{
    haveData,
    noDataNow,
    endOfStream,
}