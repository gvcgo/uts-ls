import MediaCas from '../../../android/media/MediaCas';
import Class from '../../../java/lang/Class';
import Session from '../../../android/media/MediaCas/Session';
export default interface EventListener {
    onSessionEvent(param0: MediaCas, param1: Session, param2: number, param3: number, param4: number[]): void;
    onPluginStatusUpdate(param0: MediaCas, param1: number, param2: number): void;
    onResourceLost(param0: MediaCas): void;
    onEvent(param0: MediaCas, param1: number, param2: number, param3: number[]): void;
}
