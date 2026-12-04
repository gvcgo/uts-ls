/**
 * Constants that specify when the framework must invoke the completion handler.
 */
export enum AVAudioPlayerNodeCompletionCallbackType{
    dataConsumed,
    dataRendered,
    dataPlayedBack,
}