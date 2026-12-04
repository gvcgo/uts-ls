import AudioRecordingConfiguration from '../../android/media/AudioRecordingConfiguration';
import Executor from '../../java/util/concurrent/Executor';
import AudioRecordingCallback from '../../android/media/AudioManager/AudioRecordingCallback';
import Class from '../../java/lang/Class';
export default interface AudioRecordingMonitor {
    getActiveRecordingConfiguration(): AudioRecordingConfiguration;
    registerAudioRecordingCallback(param0: Executor, param1: AudioRecordingCallback): void;
    unregisterAudioRecordingCallback(param0: AudioRecordingCallback): void;
}
