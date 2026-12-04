import Lock from '../../../../java/util/concurrent/locks/Lock';
import Class from '../../../../java/lang/Class';
export default interface ReadWriteLock {
    writeLock(): Lock;
    readLock(): Lock;
}
