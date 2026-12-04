import Bundle from '../../android/os/Bundle';
import Class from '../../java/lang/Class';
export default interface RecognitionListener {
    onBufferReceived(param0: number[]): void;
    onReadyForSpeech(param0: Bundle): void;
    onBeginningOfSpeech(): void;
    onEndOfSpeech(): void;
    onPartialResults(param0: Bundle): void;
    onRmsChanged(param0: number): void;
    onError(param0: number): void;
    onResults(param0: Bundle): void;
    onEvent(param0: number, param1: Bundle): void;
}
