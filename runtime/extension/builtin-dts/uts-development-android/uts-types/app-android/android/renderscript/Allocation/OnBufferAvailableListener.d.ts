import Allocation from '../../../android/renderscript/Allocation';
import Class from '../../../java/lang/Class';
export default interface OnBufferAvailableListener {
    onBufferAvailable(param0: Allocation): void;
}
