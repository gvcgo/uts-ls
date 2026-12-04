import JetPlayer from '../../../android/media/JetPlayer';
import Class from '../../../java/lang/Class';
export default interface OnJetEventListener {
    onJetPauseUpdate(param0: JetPlayer, param1: number): void;
    onJetNumQueuedSegmentUpdate(param0: JetPlayer, param1: number): void;
    onJetEvent(param0: JetPlayer, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    onJetUserIdUpdate(param0: JetPlayer, param1: number, param2: number): void;
}
