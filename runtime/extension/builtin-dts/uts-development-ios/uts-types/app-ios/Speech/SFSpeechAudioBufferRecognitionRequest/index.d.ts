import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';
import * as CoreMedia from 'CoreMedia';
import * as AVFAudio from 'AVFAudio';

/**
 * A request to recognize speech from captured audio content, such as audio from the device’s microphone.
 */
export class SFSpeechAudioBufferRecognitionRequest extends Speech.SFSpeechRecognitionRequest{
    /**
     * The preferred audio format for optimal speech recognition.
     */
    nativeAudioFormat: AVFAudio.AVAudioFormat
    /**
     * Appends audio in the PCM format to the end of the recognition request.
     * @paramLabel _
     */
    append(param1: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * Appends audio to the end of the recognition request.
     * @paramLabel _
     */
    appendAudioSampleBuffer(param1: CoreMedia.CMSampleBuffer): void;
    /**
     * Marks the end of audio input for the recognition request.
     */
    endAudio(): void;
    constructor();
}