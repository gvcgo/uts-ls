import SoundPool from '../../../android/media/SoundPool';
import Class from '../../../java/lang/Class';
export default interface OnLoadCompleteListener {
    onLoadComplete(param0: SoundPool, param1: number, param2: number): void;
}
