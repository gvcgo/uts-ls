import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as PHASE from 'PHASE';

/**
 * An audio stream you manage to provide a sound buffer data.
 */
export class PHASEPushStreamNode extends ObjectiveC.NSObject{
    /**
     * A meta parameter for dynamic loudness control.
     */
    gainMetaParameter: PHASE.PHASENumberMetaParameter
    /**
     * A meta parameter for dynamic rate control.
     */
    rateMetaParameter: PHASE.PHASENumberMetaParameter
    /**
     * The audio stream's output pipeline.
     */
    mixer: PHASE.PHASEMixer
    /**
     * The format of the audio stream data.
     */
    format: AVFAudio.AVAudioFormat
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer, completionCallbackType: PHASE.PHASEPushStreamCompletionCallbackCondition, completionHandler: (param0: (PHASE.PHASEPushStreamCompletionCallbackCondition))=> void): void;
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     * @paramLabel completionCallbackType
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer, completionCallbackType: PHASE.PHASEPushStreamCompletionCallbackCondition): PHASE.PHASEPushStreamCompletionCallbackCondition;
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     * @paramLabel time
     * @paramLabel options
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer, time: AVFAudio.AVAudioTime, options: PHASE.PHASEPushStreamBufferOptions): void;
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     * @paramLabel time
     * @paramLabel options
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer, time: AVFAudio.AVAudioTime, options: PHASE.PHASEPushStreamBufferOptions, completionCallbackType: PHASE.PHASEPushStreamCompletionCallbackCondition, completionHandler: (param0: (PHASE.PHASEPushStreamCompletionCallbackCondition))=> void): void;
    /**
     * Schedules audio data playback with a completion handler.
     * @paramLabel buffer
     * @paramLabel time
     * @paramLabel options
     * @paramLabel completionCallbackType
     */
    scheduleBuffer(buffer: AVFAudio.AVAudioPCMBuffer, time: AVFAudio.AVAudioTime, options: PHASE.PHASEPushStreamBufferOptions, completionCallbackType: PHASE.PHASEPushStreamCompletionCallbackCondition): PHASE.PHASEPushStreamCompletionCallbackCondition;
}