import ForkJoinPool from '../../../../java/util/concurrent/ForkJoinPool';
import ForkJoinWorkerThread from '../../../../java/util/concurrent/ForkJoinWorkerThread';
import Class from '../../../../java/lang/Class';
export default interface ForkJoinWorkerThreadFactory {
    newThread(param0: ForkJoinPool): ForkJoinWorkerThread;
}
