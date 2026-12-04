import Transaction from '../../android/view/SurfaceControl/Transaction';
import SurfaceControl from '../../android/view/SurfaceControl';
import Class from '../../java/lang/Class';
export default interface AttachedSurfaceControl {
    buildReparentTransaction(param0: SurfaceControl): Transaction;
    applyTransactionOnDraw(param0: Transaction): boolean;
}
